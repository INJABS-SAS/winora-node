// Cobros en revisión: qué cuenta como «en revisión», con una transacción del
// API y con la de un webhook. Que sea la misma regla del API lo compara otra
// prueba, en el repositorio de Winora.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { IN_REVIEW_DETAILED_STATUSES, Winora, isInReview, webhooks } from '@winorapay/node';

const SECRET = 'whsec_q8XbM3pLz0vR7tKc2Yw9nHs4Ue1Jf6Ga';

describe('isInReview', () => {
  it('por validar y sin asentar: en revisión, aunque status diga DECLINED', () => {
    // Escritos aquí y no leídos de la constante: si a ella le falta uno, falla.
    const detalles = ['AUTHORISED_TO_VALIDATE', 'WAITING_AUTHORISATION_TO_VALIDATE'];
    assert.deepEqual([...IN_REVIEW_DETAILED_STATUSES], detalles);
    for (const detailedStatus of detalles) {
      for (const status of ['PENDING', 'DECLINED', 'EXPIRED', 'ABANDONED', 'ERROR']) {
        assert.equal(isInReview({ status, detailedStatus }), true, `${status} ${detailedStatus}`);
      }
      for (const status of ['APPROVED', 'REFUNDED', 'VOIDED']) {
        assert.equal(isInReview({ status, detailedStatus }), false, `${status} ${detailedStatus}`);
      }
    }
  });

  it('otro detalle, null o ausente: no está en revisión', () => {
    for (const detailedStatus of ['AUTHORISED', 'REFUSED', 'TO_VALIDATE', '', null, undefined]) {
      assert.equal(isInReview({ status: 'PENDING', detailedStatus }), false);
    }
    assert.equal(isInReview({ status: 'DECLINED' }), false);
  });

  it('acepta lo que devuelve charges.retrieve', async () => {
    const tx = { id: 'tx-1', status: 'DECLINED', detailedStatus: 'AUTHORISED_TO_VALIDATE' };
    const winora = new Winora('wk_test_AbCdEfGhIjKlMnOp1234', {
      fetch: (async () =>
        new Response(JSON.stringify({ ok: true, data: tx }), { status: 200 })) as never,
    });
    assert.equal(isInReview(await winora.charges.retrieve('tx-1')), true);
  });

  it('acepta la transacción de un webhook', () => {
    const body = JSON.stringify({
      id: '0f8fad5b-d9cb-469f-a165-70867728950e',
      type: 'payment.declined',
      createdAt: '2026-12-16T15:00:00.000Z',
      data: {
        transaction: { id: 'tx-1', status: 'DECLINED', detailedStatus: 'AUTHORISED_TO_VALIDATE' },
      },
    });
    const event = webhooks.constructEvent(body, webhooks.generateTestHeader(body, SECRET), SECRET);
    assert.ok(event.type === 'payment.declined');
    assert.equal(isInReview(event.data.transaction), true);
  });
});
