// El ejemplo de «Cobro en revisión» del README, tal como se copia, contra un
// API simulado con las reglas de POST /charges: no cobra doble ni deja el
// pedido sin poder pagarse.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { Winora, WinoraError, isInReview } from '@winorapay/node';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8').replace(
  /\r\n/g,
  '\n',
);
const bloque = readme
  .split('```ts\n')
  .map((b) => b.split('```')[0]!)
  .find((b) => b.includes('async function pagar('))!;
const codigo = bloque.replace(/^import .*$/m, '');

const PEDIDO = { id: 7, total: 50000, correo: 'a@ejemplo.test' };
const REVISION = 'AUTHORISED_TO_VALIDATE';

function tienda(mode = 'test', cobros: any[] = []) {
  // `otroEnRevision`: otro intento pisó el detalle.
  const api = { alCrear: () => {}, falla: false };
  const json = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { 'X-Request-Id': 'r' } });
  const fail = (code: string) => json(409, { ok: false, error: { code, message: code } });
  const fetch = async (url: string | URL, init: any) => {
    if (init.method === 'GET') {
      const q = new URL(url).searchParams;
      const page = Number(q.get('page') ?? 1);
      const items = cobros
        .filter((c) => c.mode === mode && c.reference.includes(q.get('q')!))
        .reverse();
      const meta = { page, pageSize: 1, total: items.length, totalPages: items.length };
      return json(200, { ok: true, data: { items: items.slice(page - 1, page), meta } });
    }
    const llave = new Headers(init.headers).get('idempotency-key');
    const body = JSON.parse(init.body);
    let tx = cobros.find((c) => c.llave === llave);
    if (tx && (isInReview(tx) || tx.otroEnRevision)) return fail('payment/in-review');
    if (tx && tx.status !== 'PENDING') return fail('payment/already-processed');
    if (tx && (tx.mode !== mode || tx.amount !== body.amount || tx.correo !== body.customerEmail)) {
      return fail('payment/idempotency-mismatch');
    }
    if (!tx) {
      tx = { id: `tx-${cobros.length + 1}`, llave, mode, reference: body.reference.trim() };
      Object.assign(tx, { amount: body.amount, correo: body.customerEmail });
      Object.assign(tx, { status: 'PENDING', detailedStatus: null });
      cobros.push(tx);
      if (api.falla) {
        // El procesador falló: queda en ERROR y el comprador nunca tuvo enlace.
        tx.status = 'ERROR';
        const error = { code: 'payment/provider-error', message: 'falló' };
        return json(502, { ok: false, error });
      }
      api.alCrear();
    }
    return json(200, {
      ok: true,
      data: { transaction: tx, checkoutUrl: `https://pago.test/${tx.id}` },
    });
  };
  const winora = new Winora(`wk_${mode}_AbCdEfGhIjKlMnOp1234`, { fetch: fetch as never });
  const pagar = new Function('winora', 'WinoraError', 'isInReview', `${codigo}; return pagar;`)(
    winora,
    WinoraError,
    isInReview,
  ) as (p: typeof PEDIDO) => Promise<{ checkoutUrl?: string; mensaje?: string }>;
  return { cobros, pagar, api };
}

describe('el ejemplo de cobro en revisión del README', () => {
  it('pendiente: vuelve el mismo cobro, también con dos pestañas a la vez', async () => {
    const { cobros, pagar } = tienda();
    const r = await Promise.all([pagar(PEDIDO), pagar(PEDIDO)]);
    assert.deepEqual(
      [...r, await pagar(PEDIDO)].map((x) => x.checkoutUrl),
      ['https://pago.test/tx-1', 'https://pago.test/tx-1', 'https://pago.test/tx-1'],
    );
    assert.equal(cobros.length, 1);
  });

  it('abandonado o vencido: el comprador puede volver a pagar, las veces que haga falta', async () => {
    const { cobros, pagar } = tienda();
    for (const status of ['ABANDONED', 'EXPIRED', 'ABANDONED']) {
      await pagar(PEDIDO);
      cobros.at(-1).status = status;
    }
    await Promise.all([pagar(PEDIDO), pagar(PEDIDO)]);
    assert.equal((await pagar(PEDIDO)).checkoutUrl, 'https://pago.test/tx-4');
    assert.equal(cobros.length, 4);
  });

  it('rechazado: puede volver a pagar de inmediato', async () => {
    for (const status of ['DECLINED', 'ERROR']) {
      const { cobros, pagar } = tienda();
      await pagar(PEDIDO);
      cobros[0].status = status;
      assert.equal((await pagar(PEDIDO)).checkoutUrl, 'https://pago.test/tx-2');
    }
  });

  it('el procesador falla al crear el cobro: el siguiente intento sí abre', async () => {
    const { pagar, api } = tienda();
    api.falla = true;
    await assert.rejects(pagar(PEDIDO), { code: 'payment/provider-error' });
    api.falla = false;
    assert.equal((await pagar(PEDIDO)).checkoutUrl, 'https://pago.test/tx-2');
  });

  it('el mismo número de pedido pagado o pendiente en pruebas no estorba en producción', async () => {
    for (const status of ['APPROVED', 'PENDING']) {
      const pruebas = tienda('test');
      await pruebas.pagar(PEDIDO);
      pruebas.cobros[0].status = status;
      const { pagar } = tienda('live', pruebas.cobros);
      assert.equal((await pagar(PEDIDO)).checkoutUrl, 'https://pago.test/tx-2');
    }
  });

  it('cambia el total o el correo: no abre otro hasta que el anterior se cierre', async () => {
    for (const cambio of [{ total: 60000 }, { correo: 'ana@correo.com' }]) {
      const { cobros, pagar } = tienda();
      await pagar(PEDIDO);
      assert.match((await pagar({ ...PEDIDO, ...cambio })).mensaje!, /pago abierto/);
      assert.equal(cobros.length, 1);
      cobros[0].status = 'ABANDONED';
      assert.equal((await pagar({ ...PEDIDO, ...cambio })).checkoutUrl, 'https://pago.test/tx-2');
    }
  });

  it('un pendiente creado con otra llave: no entrega un segundo enlace', async () => {
    const { cobros, pagar } = tienda();
    const viejo = { id: 'tx-viejo', llave: 'pedido-7', mode: 'test', reference: 'Pedido 7' };
    cobros.push({ ...viejo, status: 'PENDING', detailedStatus: null });
    assert.match((await pagar(PEDIDO)).mensaje!, /pago abierto/);
    cobros[0].status = 'ABANDONED';
    assert.equal((await pagar(PEDIDO)).checkoutUrl, 'https://pago.test/tx-2');
  });

  it('el anterior se aprueba mientras se crea otro: no entrega el enlace', async () => {
    const { cobros, pagar, api } = tienda();
    await pagar(PEDIDO);
    cobros[0].status = 'DECLINED';
    api.alCrear = () => {
      cobros[0].status = 'APPROVED';
    };
    assert.match((await pagar(PEDIDO)).mensaje!, /ya está pagado/);
  });

  it('un cobro anterior en revisión frena el pedido', async () => {
    const { cobros, pagar } = tienda();
    await pagar(PEDIDO);
    cobros[0].status = 'ABANDONED';
    await pagar(PEDIDO);
    Object.assign(cobros[1], { status: 'EXPIRED' });
    cobros[0].detailedStatus = REVISION;
    assert.match((await pagar(PEDIDO)).mensaje!, /en revisión/);
    assert.equal(cobros.length, 2);
  });

  it('otro intento pisó el detalle: lo avisa el 409 y no crea otro', async () => {
    const { cobros, pagar } = tienda();
    await pagar(PEDIDO);
    cobros[0].status = 'ABANDONED';
    await pagar(PEDIDO);
    cobros[1].status = 'EXPIRED';
    cobros[0].otroEnRevision = true;
    assert.match((await pagar(PEDIDO)).mensaje!, /en revisión/);
    assert.equal(cobros.length, 2);
  });

  it('pagado: no cobra de nuevo; otro pedido parecido no estorba', async () => {
    const { cobros, pagar } = tienda();
    await pagar({ ...PEDIDO, id: 71 });
    cobros[0].status = 'APPROVED';
    assert.equal((await pagar(PEDIDO)).checkoutUrl, 'https://pago.test/tx-2');
    cobros[1].status = 'APPROVED';
    assert.match((await pagar(PEDIDO)).mensaje!, /ya está pagado/);
    assert.equal(cobros.length, 2);
  });
});
