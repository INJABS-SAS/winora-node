# Cambios de @winorapay/node

Formato: cada versión publicada, con lo que cambia para quien integra.
Mientras el SDK esté en 0.x, una versión menor puede traer cambios
incompatibles, y se marcan como **Incompatible**.

## Sin publicar

Nada todavía.

## 0.2.0 — 2026-12-16

### Cobro en revisión

- `isInReview(charge)` dice si un cobro está en revisión de seguridad. Recibe la
  transacción del API o el `event.data.transaction` de un webhook. También se
  exporta `IN_REVIEW_DETAILED_STATUSES`.
- **Cambia comportamiento** del API: `detailedStatus` ya no es solo informativo.
  Con `AUTHORISED_TO_VALIDATE` o `WAITING_AUTHORISATION_TO_VALIDATE` el cobro
  está en revisión y no es final, aunque `status` diga `DECLINED` (salvo
  `APPROVED`, `REFUNDED` o `VOIDED`). No vence a los 30 minutos: puede durar
  días. No lo cobres de nuevo ni crees otro cobro.
- Al entrar en revisión no llega ningún webhook. Al resolverse llega
  `payment.approved` o `payment.declined`; si ya estaba `DECLINED` y se anula,
  no llega nada.
- Errores nuevos, los dos con `retryable: false`:
  - 409 `payment/in-review` al repetir `charges.create` con la llave de un cobro
    en revisión: no uses una llave nueva;
  - 409 `collections/payment-in-review` al anular una deuda con un pago en
    revisión, registrarle un pago manual o cambiar su monto, vencimiento, mora u
    opciones de pago.
- `Receivable.paymentInReview`: `true` si la deuda tiene un pago en revisión. Solo
  viene al consultar la deuda, no en los webhooks.

### Cobros

- `charges.create` acepta `cancelUrl`: la página de tu sitio para quien sale del
  checkout sin terminar de pagar.
- `customerPhone` admite espacios, guiones, puntos y paréntesis. Si no es un
  teléfono de 7 a 15 dígitos se ignora; nunca rechaza el cobro.
- Errores nuevos: 422 `payment-method/suspended` (Winora suspendió en tu comercio
  el medio que pide el cobro; también en `subscriptions.create` con
  `paymentTokenId`) y 429 `risk/busy` (repite con la misma llave).

### Cartera

- `Receivable.discountTotal`: el descuento por pronto pago aplicado. Si en tus
  pruebas armas un `Receivable` a mano, TypeScript te pedirá el campo.
- `amountOptions` acepta `kind` (`'partial'` o `'early'`, pronto pago) y
  `validUntil`. Si Winora no te habilitó el pronto pago, `'early'` responde 403
  `collections/early-discount-not-enabled`.
- `receivables.create` y `createBatch` aceptan `notify`: avisar por correo al
  deudor.
- `receivables.recordPayment` acepta `sendReceipt`: enviarle el comprobante.

## 0.1.0 — 2026-11-17

### Webhooks

- **Incompatible** si tu `switch (event.type)` es exhaustivo (sin `default`):
  `WinoraEvent` suma cinco tipos. Agrega sus casos o un `default` que
  responda 2xx.
  - `payment.expired`: el cobro se cerró sin pago después de un intento que
    nunca se completó.
  - `payment.abandoned`: el comprador abrió el pago y se fue sin intentar
    pagar.
  - `subscription.cancellation_scheduled`: se programó la cancelación al
    final del periodo (desde tu sistema, el panel o el portal del cliente). No
    habrá más cobros; ese día llega `subscription.canceled`.
  - `subscription.cancellation_undone`: se deshizo la cancelación
    programada; la suscripción se vuelve a cobrar en su fecha.
  - `subscription.unauthorized_reported`: el cliente reportó desde su portal
    que no reconoce la suscripción; queda cancelada.
- `payment.expired` y `payment.abandoned` **no son finales**, y tampoco
  `payment.declined` ni `payment.error`: si el pago se confirma tarde, llega
  `payment.approved`. Aplica siempre el último estado.
- Cada evento trae en sus tipos la descripción de cuándo sale.

### Cobros

- `charges.create` acepta `allowedMethods` (`['card']`, `['pse']` o ambos):
  los medios que ve el comprador en el checkout de ese cobro. Se cruzan con
  los medios activos de tu comercio; si ninguno queda activo, el API
  responde 400 `payment/no-allowed-methods`. `saveCard` y `paymentTokenId`
  necesitan `'card'` (si no, 400 `payment/allowed-methods-need-card`).
  `allowedMethods: null` equivale a no mandar el campo; `[]` responde 400.
- `Transaction.allowedMethods`: los medios pedidos al crear el cobro, o
  `null` si no se pidió ninguno.
- Una tarjeta guardada solo sirve en su modo: `charges.create` con un
  `paymentTokenId` del otro modo responde 409 `token/mode-mismatch`.
- Un cobro que el comprador deja sin pagar pasa a `ABANDONED` (o `EXPIRED`
  si hubo un intento) normalmente unos 30 a 45 minutos después (en casos
  raros, más). Uno `DECLINED` o `ERROR` admite reintentar en el mismo
  checkout unos 30 minutos, así que revisa el cobro antes de crear otro. En un
  cobro solo PSE puede pasar a `ABANDONED` poco después de que el comprador
  sale del checkout.
- `Transaction.detailedStatus` puede venir `null`: es solo informativo,
  decide por `status`.
- En un pago PSE aprobado, Winora llena los `customer*` que el cobro traía
  vacíos (correo, teléfono, documento y, salvo en ventas de tienda,
  dirección y ciudad) con los datos de quien pagó. Nunca pisa lo que
  mandaste.

### Suscripciones

- `SubscriptionPlan.imageUrl` y `SubscriptionPlan.maxSubscribers` (cupos;
  `null` = ilimitado). La descripción del plan admite hasta 2000 caracteres.
  `imageUrl` solo acepta una imagen subida desde el panel (400
  `plan/image-*`).
- **Cambia comportamiento**: `subscriptionPlans.create` ignora
  `allowedMethods`. El plan y la respuesta quedan con `['card']` aunque
  mandes `['pse']` o `['card', 'pse']`: no esperes que la respuesta refleje
  lo que enviaste.
- Errores nuevos en `subscriptions`:
  - 409 `plan/full` al crear o al cambiar de plan (el plan no tiene cupos);
  - 409 `token/mode-mismatch` y `token/reported-unauthorized` al crear;
  - 409 `subscription/past-due` al pausar una suscripción en mora;
  - 409 `subscription/state-changed` al pausar, reanudar o cancelar si la
    suscripción cambió mientras tanto;
  - 409 `subscription/card-update-in-progress` al reanudar.
- Reanudar una suscripción que venía en mora la deja en `past_due`, y ya no
  cobra dos veces el mismo periodo.
- `cancel({ atPeriodEnd: true })` emite `subscription.cancellation_scheduled`;
  repetirlo no repite eventos.
- `Subscription.paymentTokenId` puede cambiar si el cliente paga con otra
  tarjeta desde su portal.

## 0.0.1

Primera versión.

- Cliente `Winora` con llave `wk_test_…` / `wk_live_…`. El modo lo define la
  llave, y la llave nunca aparece en errores, logs ni `JSON.stringify`.
- Recursos de toda la API pública:
  - `charges` y `charges.refunds`;
  - `receivables` y `debtors`;
  - `subscriptionPlans` y `subscriptions`;
  - `winora.request()` para cualquier otra ruta.
- Idempotencia automática en las escrituras: el SDK genera la `Idempotency-Key`
  si no pasas la tuya, y la mantiene en sus reintentos.
- Reintentos seguros, siempre con la misma llave:
  - sin respuesta, o un 5xx que no vino de Winora (502/504 del balanceador);
  - 429, respetando `Retry-After` (hasta 10 s);
  - 409 `request/in-progress`;
  - 5xx de Winora, solo en lecturas.
- Cada error trae `retryable`: si es `true`, repetir con la misma
  `idempotencyKey` es seguro.
- Listados paginados con `await` (una página) o `for await` (todas).
- `webhooks.constructEvent` verifica la firma `Winora-Signature` y devuelve el
  evento tipado por `type`. Incluye `generateTestHeader` para probar tu endpoint.
- Tipos de TypeScript generados desde el OpenAPI público. Funciona con ESM y
  CommonJS.
