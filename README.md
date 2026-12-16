# @winorapay/node

SDK oficial de [Winora](https://winorapay.com) para Node.js 18 o más:
cobros, reembolsos, cartera, suscripciones y webhooks, con tipos de
TypeScript sacados del OpenAPI público. Sin dependencias.

```bash
npm install @winorapay/node
```

> **Versión 0.x.** Mientras el SDK esté en 0.x, una versión menor (0.1 → 0.2)
> puede traer cambios incompatibles; están en el `CHANGELOG.md` que viene en el paquete.
> Fija la versión en tu `package.json`.

## Uso

La llave secreta (`wk_test_…` o `wk_live_…`) va solo en tu servidor, nunca en
el navegador. Genérala en **Organización → API keys**.

```ts
import { Winora, WinoraError } from '@winorapay/node';

const winora = new Winora(process.env.WINORA_API_KEY!); // wk_test_… o wk_live_…

// Cobro: redirige a checkoutUrl. La Idempotency-Key la pone el SDK, o pasa la tuya.
const { transaction, checkoutUrl } = await winora.charges.create(
  { amount: 50000, reference: 'Pedido 1001', customerEmail: 'ana@correo.com' },
  { idempotencyKey: 'pedido-1001' },
);

// Solo PSE en el checkout de este cobro (aunque tu comercio tenga tarjeta activa).
await winora.charges.create({
  amount: 50000,
  reference: 'Pedido 1002',
  customerEmail: 'ana@correo.com',
  allowedMethods: ['pse'],
});

// Una página, o todas con for await.
const page = await winora.charges.list({ status: 'APPROVED' });
for await (const tx of winora.charges.list({ status: 'APPROVED' })) {
  console.log(tx.reference, tx.amount);
}

try {
  await winora.receivables.create({
    /* … */
  });
} catch (e) {
  if (e instanceof WinoraError) console.error(e.code, e.message, e.retryable);
  else throw e;
}
```

Avisos:

- `charges.refunds.create(id)` sin `amount` reembolsa **todo** el saldo que queda.
- Una tarjeta guardada (`paymentTokenId`) solo sirve en el modo en que se
  guardó: con la llave del otro modo, el API responde 409 `token/mode-mismatch`.
- Límite: 60 peticiones cada 10 segundos por llave. Un 429 trae `Retry-After`.
- La paginación es por número de página: si el conjunto cambia mientras lo
  recorres (cobros que pasan de PENDING a APPROVED), se pueden saltar o repetir
  elementos. Para conciliar, filtra por fechas cerradas.

Recursos: `charges` (y `charges.refunds`), `receivables`, `debtors`,
`subscriptionPlans` y `subscriptions`. Para una ruta que aún no esté
envuelta, `winora.request(método, ruta, opciones)`.

## Cobro en revisión

A veces un pago queda en revisión de seguridad. Mientras tanto **no es final**,
aunque `status` diga `DECLINED`, y puede durar días. No lo cobres de nuevo ni
crees otro cobro con otra llave: si los dos se confirman, el comprador paga doble.

`isInReview(tx)` te lo dice. Antes de cobrar un pedido, revisa **todos** sus
cobros anteriores, no solo el último: uno viejo puede pasar a revisión después.

```ts
import { isInReview, WinoraError } from '@winorapay/node';

const EN_REVISION = 'Tu pago está en revisión. No hace falta pagar de nuevo.';
const PAGO_ABIERTO = 'Ya hay un pago abierto de este pedido. Termínalo o espera unos 45 minutos.';

async function pagar(pedido) {
  // Única y siempre la misma: por ella se encuentran los cobros del pedido.
  const referencia = `Pedido ${pedido.id}`;

  // ¿Algo impide cobrar? Mira todos los cobros del pedido menos `actual`.
  const impedimento = async (actual) => {
    let abierto = false;
    for await (const tx of winora.charges.list({ q: referencia })) {
      if (tx.reference !== referencia || tx.id === actual) continue; // q también trae parecidos
      if (tx.status === 'APPROVED') return 'Este pedido ya está pagado.';
      if (isInReview(tx)) return EN_REVISION;
      if (tx.status === 'PENDING') abierto = true;
    }
    return abierto && actual ? PAGO_ABIERTO : null;
  };
  const mensaje = await impedimento();
  if (mensaje) return { mensaje };

  // Una llave por intento, siempre desde la primera: si el cobro sigue pendiente
  // vuelve el mismo; si ya terminó, se pasa al siguiente.
  for (let intento = 0; ; intento++) {
    try {
      const { transaction, checkoutUrl } = await winora.charges.create(
        { amount: pedido.total, reference: referencia, customerEmail: pedido.correo },
        { idempotencyKey: `pedido-${winora.mode}-${pedido.id}-${intento}` },
      );
      // Otro cobro pudo aprobarse mientras tanto: se mira antes de dar el enlace.
      const mensaje = await impedimento(transaction.id);
      return mensaje ? { mensaje } : { checkoutUrl };
    } catch (e) {
      if (!(e instanceof WinoraError)) throw e;
      if (e.code === 'payment/in-review') return { mensaje: EN_REVISION };
      if (e.code === 'payment/idempotency-mismatch') return { mensaje: PAGO_ABIERTO };
      if (e.code !== 'payment/already-processed') throw e;
    }
  }
}
```

- `PAGO_ABIERTO` sale si el total o el correo cambiaron, o si hay otro cobro
  del pedido sin terminar. Un cobro sin pagar se cierra solo, normalmente en 30 a
  45 minutos. No le cambies la llave antes: quedarían dos cobros abiertos.
- La `reference` de un pedido no puede cambiar: si cambia, no se encuentran sus
  cobros anteriores y se podría cobrar dos veces. Va sin espacios al borde, porque
  Winora los quita.
- Tras un rechazo, el ejemplo crea otro cobro. Si el comprador dejó abierta la
  página anterior, todavía puede reintentar ahí y pagar ambos: reembolsa uno.
- Si ya manejas tus propias llaves, antes de usar una nueva repite
  `charges.create` con las anteriores del pedido. El 409 `payment/in-review`
  avisa aunque `isInReview` no lo vea, porque `isInReview` mira solo el último
  intento de pago del cobro. Con ese 409, nunca cambies de llave.
- Al entrar en revisión **no llega ningún webhook**: consulta el cobro. Antes
  pudo llegar `payment.declined`.
- Al resolverse llega `payment.approved` o `payment.declined`. Si ya estaba
  `DECLINED` y se anula, no llega nada: vuelve a consultarlo.
- Si ya habías creado otro cobro y los dos se aprueban, reembolsa uno: guarda el
  id de todos los cobros del pedido para reconocerlo en `payment.approved`.
- En cartera, `receivable.paymentInReview` avisa que la deuda tiene un pago en
  revisión. Anularla, cambiar su monto o registrarle un pago manual responde 409
  `collections/payment-in-review`.

## Webhooks

```ts
import express from 'express';
import { webhooks, WinoraSignatureError } from '@winorapay/node';

// El cuerpo CRUDO: la firma va sobre los bytes tal como llegaron.
app.post('/winora/webhooks', express.raw({ type: 'application/json' }), async (req, res) => {
  let event;
  try {
    event = webhooks.constructEvent(
      req.body,
      req.get('Winora-Signature'),
      process.env.WINORA_WEBHOOK_SECRET!,
    );
  } catch (e) {
    if (e instanceof WinoraSignatureError) return res.sendStatus(400);
    throw e;
  }
  res.sendStatus(200); // 2xx a todo evento, aunque no lo uses: lo demás se reintenta

  // Winora reintenta si no recibió tu 200, y el panel permite reenviar:
  // el mismo evento puede llegar más de una vez, siempre con el mismo id.
  if (await yaProcesado(event.id)) return;

  switch (event.type) {
    case 'payment.approved': {
      const tx = event.data.transaction; // tipado
      // Los cobros con llave wk_test_ también avisan a tus endpoints.
      // Entrega una sola vez por pedido: si ya lo pagó otro cobro, reembolsa este.
      if (tx.mode === 'live') await entregarPedido(tx);
      break;
    }
    case 'payment.expired':
    case 'payment.abandoned':
      // No son finales: si el pago se confirma tarde, llega payment.approved.
      await marcarSinPagar(event.data.transaction.id);
      break;
    case 'subscription.cancellation_scheduled':
      // No habrá más cobros; el día del fin del periodo llega subscription.canceled.
      await marcarNoRenueva(event.data.subscription.id);
      break;
    case 'subscription.cancellation_undone':
      await marcarRenueva(event.data.subscription.id);
      break;
    default:
      break; // tipos que no usas, o que Winora agregue después
  }
  await marcarProcesado(event.id);
});
```

`constructEvent` verifica la firma (HMAC-SHA256 con tu `whsec_…`), rechaza
firmas de más de 5 minutos y devuelve el evento tipado según su `type`. Para
probar tu endpoint sin Winora: `webhooks.generateTestHeader(cuerpo, secreto)`.

- **Repetidos:** descarta por `event.id`. Un reintento llega con firma nueva,
  así que la ventana de 5 minutos no lo frena.
- **Estados que no son finales:** `payment.expired`, `payment.abandoned`,
  `payment.declined` y `payment.error` pueden terminar en `payment.approved`
  si el pago se confirma tarde. Guarda siempre el último estado; no canceles
  un pedido para siempre por uno de ellos, y antes de cobrar de nuevo mira si
  el cobro está [en revisión](#cobro-en-revisión).
- **Cancelación programada:** `subscription.cancellation_scheduled` y
  `subscription.cancellation_undone` pueden alternarse (programar, deshacer,
  programar). Aplica el estado de `event.data.subscription` que llega, no
  solo el tipo.
- **Pausar y reanudar** una suscripción (desde tu sistema, el panel o el
  portal del cliente) no emiten webhook: consulta con
  `subscriptions.retrieve` si lo necesitas.
- **Pruebas:** revisa `mode` antes de entregar algo real.
- **Tipos nuevos:** deja un `default` que no falle. Si tu endpoint responde
  500 a un tipo que no conoce, Winora lo seguirá reintentando.
- Sirve para los webhooks de **Organización → Webhooks** (secreto `whsec_…`).
  El aviso al `confirmationUrl` de un link de pago usa otro secreto y no se
  verifica con este método.

## Errores

Lo que falla al hablar con Winora llega como `WinoraError` o una subclase.
Decide por `code`, que es estable; el `message` es para personas y puede
cambiar. La excepción es `WinoraConfigError`: un error de tu código (una
llave u opción inválida), que no es subclase de `WinoraError`.

| Campo            | Qué es                                                                     |
| ---------------- | -------------------------------------------------------------------------- |
| `code`           | Código del API (`payment/invalid-customer-email`) o del SDK (`sdk/…`)      |
| `status`         | HTTP de la respuesta, o `null` si no llegó respuesta                       |
| `retryable`      | Si repetir la misma petición, tal cual, tiene sentido                      |
| `idempotencyKey` | La llave que se mandó en una escritura: úsala para repetirla o consultarla |
| `requestId`      | `X-Request-Id` de la respuesta: dáselo a soporte si escribes a Winora      |

| Clase                   | Cuándo                                                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `WinoraError`           | El API respondió con un error (4xx o 5xx)                                                                        |
| `WinoraConnectionError` | No llegó respuesta (red caída, timeout). Subclase de `WinoraError`                                               |
| `WinoraSignatureError`  | La firma de un webhook no sirve. Subclase de `WinoraError`                                                       |
| `WinoraConfigError`     | La llave, una opción o un argumento no sirven. Se lanza antes de enviar nada. Extiende `Error`, no `WinoraError` |

Códigos propios del SDK:

- `sdk/timeout` y `sdk/connection-error`: no llegó respuesta.
- `sdk/request-error`: la petición no salió.
- `sdk/unknown-outcome`: no se sabe si llegó. En una escritura, repítela con la
  misma `idempotencyKey`, que viene en el error.
- `sdk/webhook-*`: problemas con la firma de un webhook.
- `http/<status>` (p. ej. `http/504`): una respuesta que no escribió Winora,
  como un 502 o 504 del balanceador. La operación pudo quedar hecha: repítela
  con la misma `idempotencyKey`.

## Opciones

```ts
new Winora(llave, {
  baseUrl: 'https://api.winorapay.com/api/v1', // por defecto
  timeoutMs: 30_000, // por intento
  maxNetworkRetries: 2, // 0 a 5
  retryBaseDelayMs: 500,
  fetch, // un fetch propio (proxy, pruebas)
});
```

## Reintentos

El SDK repite solo lo que es seguro repetir, hasta `maxNetworkRetries` veces.
Las escrituras se repiten siempre con la misma `Idempotency-Key`.

| Qué pasó                                                                        | El SDK                                                                                                          |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Sin respuesta (red caída, timeout)                                              | Repite                                                                                                          |
| 5xx que **no** vino de Winora (`code` `http/502`, `http/504`…, del balanceador) | Repite, también en escrituras: pudo quedar hecha                                                                |
| 429                                                                             | Espera lo que diga `Retry-After` y repite. No repite si pide más de 10 s, ni con `api/too-many-failed-attempts` |
| 409 `request/in-progress` (la misma llave sigue en curso)                       | Espera y repite                                                                                                 |
| 5xx de Winora (trae un `code` del API) en una lectura                           | Repite                                                                                                          |
| 5xx de Winora en una escritura                                                  | **No repite**: el intento quedó registrado como fallido                                                         |
| Cualquier otro 4xx                                                              | No repite                                                                                                       |

Si el error te llega a ti, **decide por `retryable`, no por `status`**:

- **`retryable: true`:** repite la MISMA llamada con la MISMA `idempotencyKey`
  (viene en el error). Winora devuelve lo que pasó en vez de hacerlo dos veces.
  Así se cubren `sdk/unknown-outcome`, `sdk/timeout` y los `http/5xx` del
  balanceador: en esos casos la operación pudo quedar hecha, y una llave nueva
  la duplicaría.
- **`retryable: false` con un 5xx de Winora en una escritura:** el intento
  falló y la misma llave devolverá ese fallo. Consulta el estado (por ejemplo
  `charges.retrieve`) y, solo si no quedó hecho ni está en revisión, repite con
  una llave nueva.
- **429 (`retryable: true`):** repite, pero **más tarde**, no en bucle. El SDK
  ya esperó lo que podía (hasta 10 s). `api/too-many-failed-attempts` es un
  bloqueo temporal por muchos intentos fallidos y dura varios minutos.
- **`retryable: false` con un 4xx:** corrige la petición; repetirla igual no
  sirve. Con 409 `payment/in-review` no hay nada que corregir: el cobro está
  [en revisión](#cobro-en-revisión), no crees otro.
- **`retryable: false` sin `status` (`sdk/request-error`):** la petición no
  salió; corrígela.

Guía completa: https://merchant.winorapay.com/docs · Licencia MIT.
