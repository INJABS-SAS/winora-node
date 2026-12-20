// GENERADO por scripts/generar-tipos.mjs desde el OpenAPI público. No editar a mano.
/* eslint-disable */
export interface paths {
    "/charges": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Listar transacciones (filtros + paginación) */
        get: operations["getCharges"];
        put?: never;
        /**
         * Crear un cobro (devuelve el link de pago alojado)
         * @description Crea el cobro en PENDING y devuelve `checkoutUrl`. El checkout ofrece los medios que tu comercio tiene habilitados en el modo de la llave, cruzados con `allowedMethods` si lo mandas (si no queda ninguno: 400 `payment/no-allowed-methods`). Reintentar con la misma `Idempotency-Key` un cobro en revisión de seguridad (`detailedStatus` `AUTHORISED_TO_VALIDATE` o `WAITING_AUTHORISATION_TO_VALIDATE`) responde 409 `payment/in-review`: no crees otro cobro. Si el cobro de esa llave ya se envió al banco (el comprador empezó a pagar) y no se puede entregar un formulario nuevo, responde 409 `payment/sent-to-bank`: el cobro sigue PENDING; consúltalo y no crees otro. Con `paymentTokenId`, la tarjeta tiene que ser de tu comercio (404 `token/not-found`) y del mismo modo que la llave (409 `token/mode-mismatch`). Si el antifraude lo bloquea responde 422 `risk_blocked`; si en ese momento llegan muchos cobros a la vez con el mismo correo, 429 `risk/busy`: repite con la misma llave. Si Winora suspendió el medio que el cobro necesita (tarjeta para `paymentTokenId`/`saveCard`, o todo lo de `allowedMethods`) responde 422 `payment-method/suspended`, también si suspendió todos los medios del comercio. Escríbenos a soporte. Un cobro que pasa a EXPIRED, ABANDONED, DECLINED o ERROR todavía puede terminar en APPROVED si el pago se confirma tarde: aplica siempre el último estado.
         */
        post: operations["postCharges"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/charges/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Consultar una transacción */
        get: operations["getChargesId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/charges/{id}/refunds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Listar reembolsos de un cobro */
        get: operations["getChargesIdRefunds"];
        put?: never;
        /** Reembolsar un cobro (total o parcial) */
        post: operations["postChargesIdRefunds"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/debtors": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Crear un deudor (o traer el que ya existe con ese documento) */
        post: operations["postDebtors"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/receivables": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Listar deudas (por referencia, estado, documento o vencimiento) */
        get: operations["getReceivables"];
        put?: never;
        /** Crear una deuda (con su deudor) y obtener su link de pago */
        post: operations["postReceivables"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/receivables/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Consultar una deuda */
        get: operations["getReceivablesId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Corregir una deuda pendiente (concepto, referencia, monto, vencimiento…) */
        patch: operations["patchReceivablesId"];
        trace?: never;
    };
    "/receivables/{id}/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Registrar un pago recibido por fuera de Winora */
        post: operations["postReceivablesIdPayments"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/receivables/{id}/void": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Anular una deuda pendiente (el link deja de cobrar) */
        post: operations["postReceivablesIdVoid"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/receivables/batch": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Crear varias deudas (hasta 200); el resultado dice cuál quedó */
        post: operations["postReceivablesBatch"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscription-plans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Listar planes del comercio
         * @description Los planes no tienen modo: el mismo plan sirve con la llave de pruebas y con la de producción. Lo que tiene modo es cada suscripción.
         */
        get: operations["getSubscriptionPlans"];
        put?: never;
        /**
         * Crear plan de suscripción
         * @description `amountMinor` va en pesos enteros. `allowedMethods` se ignora: el plan siempre queda con `["card"]`. `imageUrl` solo acepta una imagen subida desde el panel (400 `plan/image-not-allowed`, `plan/image-not-found`, `plan/image-type-not-allowed` o `plan/image-too-large`). `maxSubscribers` limita los cupos (null = ilimitado).
         */
        post: operations["postSubscriptionPlans"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscription-plans/{planId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Detalle de plan */
        get: operations["getSubscriptionPlansPlanId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscriptions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Listar suscripciones del comercio
         * @description Solo las del modo de la llave: con wk_test_ las de pruebas, con wk_live_ las de producción.
         */
        get: operations["getSubscriptions"];
        put?: never;
        /**
         * Crear una suscripción con una tarjeta ya guardada
         * @description Crea la suscripción `active` (llega `subscription.created`); el primer periodo se cobra en la siguiente corrida del cobro automático (cada hora) y, si se aprueba, llega `subscription.charged`. Sin `paymentTokenId` no hay con qué cobrar: en esa corrida queda en mora (`past_due`) y, desde el segundo intento, llega `subscription.payment_method_required`. Errores propios: 404 `plan/not-found` y `token/not-found`; 409 `plan/inactive`, `plan/full` (sin cupos), `token/customer-mismatch` (la tarjeta es de otro correo), `token/mode-mismatch` (la tarjeta es del otro modo) y `token/reported-unauthorized`; 422 `payment-method/suspended` si Winora suspendió la tarjeta en tu comercio y mandas `paymentTokenId`, y 422 `risk_blocked` si el precio del plan pasa de un tope de monto que Winora le fijó a tu comercio (solo en producción): no se crea la suscripción.
         */
        post: operations["postSubscriptions"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscriptions/{subId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Detalle de suscripción
         * @description Una suscripción del otro modo (creada con la llave de pruebas si usas la de producción, o al revés) responde 404 `subscription/not-found`. Lo mismo en sus cobros y en pausar, reanudar, cancelar y cambiar plan.
         */
        get: operations["getSubscriptionsSubId"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscriptions/{subId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancelar suscripción
         * @description Con `atPeriodEnd: true` (por defecto) programa la cancelación: no hay más cobros, llega `subscription.cancellation_scheduled` y, en la fecha del próximo cobro, `subscription.canceled`. Repetirla no repite eventos. Con `false` termina de una vez y llega `subscription.canceled`. Cancelar una ya cancelada la devuelve igual.
         */
        post: operations["postSubscriptionsSubIdCancel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscriptions/{subId}/change-plan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cambiar plan (aplica al próximo período)
         * @description Sin prorrateo: el periodo en curso queda como está y el plan nuevo se cobra desde el siguiente. Errores propios: 404 `plan/not-found`; 409 `plan/inactive`, `plan/full` (el plan nuevo no tiene cupos) y `subscription/canceled`; 422 `risk_blocked` si el precio del plan nuevo no está permitido en el comercio.
         */
        post: operations["postSubscriptionsSubIdChangePlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscriptions/{subId}/invoices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Historial de cobros de la suscripción */
        get: operations["getSubscriptionsSubIdInvoices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscriptions/{subId}/pause": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Pausar suscripción
         * @description Pausa una suscripción `active` (si ya estaba pausada, la devuelve igual). Una en mora (`past_due`) responde 409 con el código `subscription/past-due`: primero tiene que ponerse al día o cancelarse. Una cancelada responde 409 `subscription/already-canceled`; si cambió de estado mientras se procesaba, 409 `subscription/state-changed`. Pausar no emite webhook.
         */
        post: operations["postSubscriptionsSubIdPause"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/subscriptions/{subId}/resume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reanudar suscripción
         * @description Solo una `paused` (si no, 409 `subscription/not-paused`). Si su periodo pagado sigue vigente, el próximo cobro queda al final de ese periodo; si no, se cobra en la siguiente corrida. Si venía en mora vuelve a `past_due` con sus reintentos. 409 `subscription/card-update-in-progress` si el cliente está pagando con otra tarjeta desde su portal, y `subscription/state-changed` si cambió de estado mientras se procesaba. Reanudar no emite webhook.
         */
        post: operations["postSubscriptionsSubIdResume"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface webhooks {
    "payment.abandoned": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento payment.abandoned
         * @description El comprador abrió el pago y se fue sin intentar pagar. No es final: si aun así se aprueba, llega payment.approved. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookPaymentAbandoned"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "payment.approved": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento payment.approved
         * @description El cobro se aprobó. Puede llegar después de payment.expired, payment.abandoned, payment.declined o payment.error (un pago tardío o un reintento del comprador): aplica siempre el último estado. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookPaymentApproved"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "payment.declined": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento payment.declined
         * @description El banco o la red rechazaron el cobro. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookPaymentDeclined"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "payment.error": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento payment.error
         * @description Falla al procesar el cobro. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookPaymentError"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "payment.expired": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento payment.expired
         * @description El cobro se cerró sin pago después de un intento que nunca se completó. No es final: si el banco aprueba después, llega payment.approved. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookPaymentExpired"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "payment.refunded": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento payment.refunded
         * @description Se aprobó un reembolso, total o parcial: cada reembolso trae su evento (mira refundedAmount). Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookPaymentRefunded"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "payment.voided": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento payment.voided
         * @description El cobro se anuló. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookPaymentVoided"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "receivable.created": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento receivable.created
         * @description Se creó una deuda (panel, archivo, carga masiva, recurrente, formulario o API). Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookReceivableCreated"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "receivable.overdue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento receivable.overdue
         * @description La deuda venció sin pagarse (una vez, a las 00:30 de Bogotá). Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookReceivableOverdue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "receivable.paid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento receivable.paid
         * @description La deuda quedó pagada. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookReceivablePaid"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "receivable.partially_paid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento receivable.partially_paid
         * @description Entró un abono a la deuda (en línea o registrado por fuera). Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookReceivablePartiallyPaid"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "receivable.reopened": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento receivable.reopened
         * @description El saldo volvió a subir (un reembolso, o se quitó un pago registrado). Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookReceivableReopened"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "receivable.voided": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento receivable.voided
         * @description La deuda se anuló. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookReceivableVoided"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "subscription.canceled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento subscription.canceled
         * @description La suscripción terminó: por ejemplo, cancelada de una vez, al llegar la fecha de una cancelación programada o tras 30 días en mora. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookSubscriptionCanceled"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "subscription.cancellation_scheduled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento subscription.cancellation_scheduled
         * @description Se programó la cancelación al final del periodo: no habrá más cobros y ese día llega subscription.canceled, salvo que antes llegue subscription.cancellation_undone. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookSubscriptionCancellationScheduled"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "subscription.cancellation_undone": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento subscription.cancellation_undone
         * @description Se deshizo la cancelación programada: la suscripción sigue y se cobrará en su próxima fecha. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookSubscriptionCancellationUndone"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "subscription.charged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento subscription.charged
         * @description Se cobró un periodo (por adelantado), o el cliente pagó con otra tarjeta desde su portal. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookSubscriptionCharged"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "subscription.created": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento subscription.created
         * @description Se creó una suscripción. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookSubscriptionCreated"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "subscription.payment_failed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento subscription.payment_failed
         * @description Falló el cobro de un periodo: la suscripción queda en mora (past_due) y se reintenta. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookSubscriptionPaymentFailed"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "subscription.payment_method_required": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento subscription.payment_method_required
         * @description El cobro ya falló varias veces: hay que pedirle al cliente otro medio de pago. Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookSubscriptionPaymentMethodRequired"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "subscription.unauthorized_reported": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Evento subscription.unauthorized_reported
         * @description El cliente reportó desde su portal que no reconoce la suscripción: queda cancelada (si seguía activa, llega también subscription.canceled). Winora hace POST a cada endpoint configurado en el panel. Verifica la cabecera `Winora-Signature` con el cuerpo crudo y responde 2xx a todo evento, aunque no lo uses: cualquier otra respuesta se reintenta.
         */
        post: operations["webhookSubscriptionUnauthorizedReported"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export interface components {
    schemas: {
        Charge: {
            transaction: {
                /** Format: uuid */
                id: string;
                /** @description Siempre "procesador". Es informativo: no decidas nada por este campo. */
                provider: string;
                amount: number;
                currency: string;
                reference: string;
                description: string | null;
                /** @enum {string} */
                status: "PENDING" | "APPROVED" | "DECLINED" | "VOIDED" | "ERROR" | "REFUNDED" | "EXPIRED" | "ABANDONED";
                checkoutState: ("OPENED" | "PAYMENT_SUBMITTED" | "PAYMENT_ABORTED" | "LEFT_BY_PAYER") | null;
                checkoutOpenedAt: string | null;
                checkoutSubmittedAt: string | null;
                checkoutLeftAt: string | null;
                paymentMethod: ("card" | "pse" | "nequi" | "daviplata" | "transfiya" | "efecty" | "bancolombia" | "cash") | null;
                providerTxId: string | null;
                /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). */
                customerEmail: string | null;
                customerFirstName: string | null;
                customerLastName: string | null;
                customerDocType: ("CC" | "NIT" | "CE" | "TI" | "PP") | null;
                /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). */
                customerDocNumber: string | null;
                /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). */
                customerPhone: string | null;
                /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). En las ventas de la tienda es la dirección de envío y no se toca. */
                customerCity: string | null;
                /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). En las ventas de la tienda es la dirección de envío y no se toca. */
                customerAddress: string | null;
                authNumber: string | null;
                cardBrand: string | null;
                cardLast4: string | null;
                cus: string | null;
                bank: string | null;
                /** @description Estado detallado que reporta el procesador (p. ej. AUTHORISED). Decide por status, salvo AUTHORISED_TO_VALIDATE y WAITING_AUTHORISATION_TO_VALIDATE: el cobro está en revisión de seguridad y no es final aunque status diga PENDING o DECLINED; no lo vuelvas a cobrar. Puede venir null. */
                detailedStatus: string | null;
                acquirerResponseCode: string | null;
                acquirerResponseMessage: string | null;
                cardPan: string | null;
                cardType: string | null;
                cardCountry: string | null;
                installments: number | null;
                ipAddress: string | null;
                refundedAmount: number;
                winoraFee: number | null;
                returnUrl: string | null;
                /** @description Medios permitidos al crear el cobro. null = sin filtro. */
                allowedMethods: ("card" | "pse")[] | null;
                /** @enum {string} */
                mode: "test" | "live";
                /** @enum {string} */
                source: "link" | "token" | "api" | "plugin" | "checkout";
                createdAt: string;
                updatedAt: string;
            } & {
                [key: string]: unknown;
            };
            /** Format: uri */
            checkoutUrl: string;
        };
        Transaction: {
            /** Format: uuid */
            id: string;
            /** @description Siempre "procesador". Es informativo: no decidas nada por este campo. */
            provider: string;
            amount: number;
            currency: string;
            reference: string;
            description: string | null;
            /** @enum {string} */
            status: "PENDING" | "APPROVED" | "DECLINED" | "VOIDED" | "ERROR" | "REFUNDED" | "EXPIRED" | "ABANDONED";
            checkoutState: ("OPENED" | "PAYMENT_SUBMITTED" | "PAYMENT_ABORTED" | "LEFT_BY_PAYER") | null;
            checkoutOpenedAt: string | null;
            checkoutSubmittedAt: string | null;
            checkoutLeftAt: string | null;
            paymentMethod: ("card" | "pse" | "nequi" | "daviplata" | "transfiya" | "efecty" | "bancolombia" | "cash") | null;
            providerTxId: string | null;
            /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). */
            customerEmail: string | null;
            customerFirstName: string | null;
            customerLastName: string | null;
            customerDocType: ("CC" | "NIT" | "CE" | "TI" | "PP") | null;
            /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). */
            customerDocNumber: string | null;
            /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). */
            customerPhone: string | null;
            /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). En las ventas de la tienda es la dirección de envío y no se toca. */
            customerCity: string | null;
            /** @description En un pago PSE aprobado, si venía vacío, Winora lo llena con el dato de quien pagó (nunca pisa lo que mandaste al crear el cobro). En las ventas de la tienda es la dirección de envío y no se toca. */
            customerAddress: string | null;
            authNumber: string | null;
            cardBrand: string | null;
            cardLast4: string | null;
            cus: string | null;
            bank: string | null;
            /** @description Estado detallado que reporta el procesador (p. ej. AUTHORISED). Decide por status, salvo AUTHORISED_TO_VALIDATE y WAITING_AUTHORISATION_TO_VALIDATE: el cobro está en revisión de seguridad y no es final aunque status diga PENDING o DECLINED; no lo vuelvas a cobrar. Puede venir null. */
            detailedStatus: string | null;
            acquirerResponseCode: string | null;
            acquirerResponseMessage: string | null;
            cardPan: string | null;
            cardType: string | null;
            cardCountry: string | null;
            installments: number | null;
            ipAddress: string | null;
            refundedAmount: number;
            winoraFee: number | null;
            returnUrl: string | null;
            /** @description Medios permitidos al crear el cobro. null = sin filtro. */
            allowedMethods: ("card" | "pse")[] | null;
            /** @enum {string} */
            mode: "test" | "live";
            /** @enum {string} */
            source: "link" | "token" | "api" | "plugin" | "checkout";
            createdAt: string;
            updatedAt: string;
        };
        Refund: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            transactionId: string;
            amount: number;
            reason: string | null;
            /** @enum {string} */
            status: "pending" | "approved" | "failed";
            providerRefundId: string | null;
            createdAt: string;
        };
        Receivable: {
            /** Format: uuid */
            id: string;
            externalRef: string | null;
            concept: string;
            amount: number;
            chargesTotal: number;
            /** @description Descuento por pronto pago aplicado, en pesos enteros. amount no cambia: amount + chargesTotal = lo pagado (neto de reembolsos) + discountTotal + balance. Una deuda pagada con pronto pago llega como receivable.paid con un pago menor que amount. */
            discountTotal: number;
            balance: number;
            currency: string;
            dueDate: string;
            /** @enum {string} */
            status: "open" | "partially_paid" | "paid" | "voided";
            overdue: boolean;
            /** @enum {string} */
            mode: "test" | "live";
            project: string | null;
            debtor: {
                /** Format: uuid */
                id: string;
                fullName: string;
                docType: ("CC" | "NIT" | "CE" | "TI" | "PP") | null;
                docNumber: string | null;
                email: string | null;
                phone: string | null;
            } & {
                [key: string]: unknown;
            };
            form: ({
                /** Format: uuid */
                id: string;
                name: string;
                answers: ({
                    label: string;
                    value: string;
                } & {
                    [key: string]: unknown;
                })[];
            } & {
                [key: string]: unknown;
            }) | null;
            payUrl: string | null;
            /** @description true si la deuda tiene un pago en línea en revisión de seguridad. Mientras tanto queda congelada: anularla, cambiar su monto o registrar un pago manual responde 409 collections/payment-in-review. Solo viene al consultar la deuda por la API, no en los webhooks. Ausente = no. */
            paymentInReview?: boolean;
            paidAt: string | null;
            voidedAt: string | null;
            createdAt: string;
        };
        ReceivablesBatchResult: {
            created: number;
            failed: number;
            items: (({
                index: number;
                /** @constant */
                ok: true;
                receivable: {
                    /** Format: uuid */
                    id: string;
                    externalRef: string | null;
                    concept: string;
                    amount: number;
                    chargesTotal: number;
                    /** @description Descuento por pronto pago aplicado, en pesos enteros. amount no cambia: amount + chargesTotal = lo pagado (neto de reembolsos) + discountTotal + balance. Una deuda pagada con pronto pago llega como receivable.paid con un pago menor que amount. */
                    discountTotal: number;
                    balance: number;
                    currency: string;
                    dueDate: string;
                    /** @enum {string} */
                    status: "open" | "partially_paid" | "paid" | "voided";
                    overdue: boolean;
                    /** @enum {string} */
                    mode: "test" | "live";
                    project: string | null;
                    debtor: {
                        /** Format: uuid */
                        id: string;
                        fullName: string;
                        docType: ("CC" | "NIT" | "CE" | "TI" | "PP") | null;
                        docNumber: string | null;
                        email: string | null;
                        phone: string | null;
                    } & {
                        [key: string]: unknown;
                    };
                    form: ({
                        /** Format: uuid */
                        id: string;
                        name: string;
                        answers: ({
                            label: string;
                            value: string;
                        } & {
                            [key: string]: unknown;
                        })[];
                    } & {
                        [key: string]: unknown;
                    }) | null;
                    payUrl: string | null;
                    /** @description true si la deuda tiene un pago en línea en revisión de seguridad. Mientras tanto queda congelada: anularla, cambiar su monto o registrar un pago manual responde 409 collections/payment-in-review. Solo viene al consultar la deuda por la API, no en los webhooks. Ausente = no. */
                    paymentInReview?: boolean;
                    paidAt: string | null;
                    voidedAt: string | null;
                    createdAt: string;
                } & {
                    [key: string]: unknown;
                };
            } & {
                [key: string]: unknown;
            }) | ({
                index: number;
                /** @constant */
                ok: false;
                error: {
                    code: string;
                    message: string;
                } & {
                    [key: string]: unknown;
                };
            } & {
                [key: string]: unknown;
            }))[];
        };
        Debtor: {
            /** Format: uuid */
            id: string;
            fullName: string;
            docType: ("CC" | "NIT" | "CE" | "TI" | "PP") | null;
            docNumber: string | null;
            email: string | null;
            phone: string | null;
            statementUrl: string;
        };
        SubscriptionPlan: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            orgId: string;
            name: string;
            description: string | null;
            /** @description Pesos colombianos enteros (no centavos), a pesar del nombre. */
            amountMinor: number;
            currency: string;
            /** @enum {string} */
            interval: "day" | "week" | "month" | "year";
            intervalCount: number;
            active: boolean;
            /** @description Medios del plan. Siempre ["card"]: una suscripción solo se cobra con tarjeta. */
            allowedMethods: string[];
            /** @description Imagen que sale en la página /subscribe del plan. null = sin imagen. */
            imageUrl: string | null;
            /** @description Máximo de suscriptores a la vez. null = ilimitado. */
            maxSubscribers: number | null;
            createdAt: string;
            updatedAt: string;
        };
        Subscription: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            orgId: string;
            /** Format: uuid */
            planId: string;
            /** @enum {string} */
            status: "active" | "past_due" | "paused" | "canceled";
            /** Format: email */
            customerEmail: string;
            customerFirstName: string | null;
            customerLastName: string | null;
            customerPhone: string | null;
            customerDocType: string | null;
            customerDocNumber: string | null;
            /** @description Tarjeta guardada con la que se cobra cada periodo. Cambia si el cliente paga con otra tarjeta desde su portal. */
            paymentTokenId: string | null;
            /** @enum {string} */
            mode: "test" | "live";
            /** @description Inicio del periodo vigente. Cada periodo se cobra por adelantado, al empezar. */
            currentPeriodStart: string;
            /** @description Fin del periodo vigente. */
            currentPeriodEnd: string;
            /** @description Próximo intento de cobro. Tras un cobro aprobado queda en el fin del periodo pagado; en mora, es el próximo reintento. Una suscripción creada por API sin cobro todavía lo tiene en su fecha de alta: se cobra en la siguiente corrida (cada hora). */
            nextBillingDate: string;
            /** @description Cancelación programada: no habrá más cobros y en nextBillingDate llega subscription.canceled. */
            cancelAtPeriodEnd: boolean;
            canceledAt: string | null;
            failedAttemptCount: number;
            pastDueSince: string | null;
            createdAt: string;
            updatedAt: string;
        };
        SubscriptionInvoice: {
            /** Format: uuid */
            id: string;
            /** Format: uuid */
            subscriptionId: string;
            periodStart: string;
            periodEnd: string;
            /** @description Pesos colombianos enteros (no centavos), a pesar del nombre. */
            amountMinor: number;
            currency: string;
            /** @enum {string} */
            status: "pending" | "paid" | "failed" | "voided";
            transactionId: string | null;
            attemptCount: number;
            nextAttemptAt: string | null;
            lastError: string | null;
            createdAt: string;
            updatedAt: string;
        };
        PageMeta: {
            page: number;
            pageSize: number;
            total: number;
            totalPages: number;
        };
        /** @description Cada respuesta de error de cada operación lista en la extensión `x-error-codes` los códigos que puede traer con ese estado: `code`, `meaning` (qué pasó), `action` (qué hacer: corregir, reintentar, consultar, esperar, no cobrar de nuevo o no reintentar) y a veces `note` (lo propio de esa operación). En `examples` hay un cuerpo de ejemplo por código. */
        Error: {
            /** @constant */
            ok: false;
            error: {
                /** @description Código estable para decidir en tu código, p. ej. `payment/invalid-customer-email`. */
                code: string;
                /** @description Mensaje en español, apto para mostrar. */
                message: string;
                /** @description Solo en `validation/invalid-input`: qué campo falló y por qué (campo → mensajes). */
                details?: {
                    [key: string]: string[];
                };
                /** @description Datos para seguir, en algunos códigos (p. ej. `methods` en `payment-method/suspended`). */
                context?: {
                    [key: string]: unknown;
                };
            };
        };
    };
    responses: {
        /** @description Falta la llave de API o no sirve: no existe o fue revocada, la cuenta está suspendida o cerrada, o es una llave wk_live_ sin la verificación aprobada. Códigos: `api/missing-key`, `api/invalid-key`. */
        Unauthorized: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Demasiadas peticiones: espera los segundos que dice Retry-After y reintenta. Códigos: `api/too-many-failed-attempts`, `api/rate-limited`. */
        TooManyRequests: {
            headers: {
                /** @description Segundos a esperar antes de repetir la petición. */
                "Retry-After"?: number;
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `http/400`. */
        InvalidId: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Falla de Winora. Es una consulta: puedes reintentar en unos segundos. Códigos: `internal/error`. */
        ServerErrorRead: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Falla de Winora a mitad de la operación. Repetirla con la misma Idempotency-Key no la intenta de nuevo: responde 409 request/indeterminate. Consulta el estado y, si no quedó hecho, reintenta con una llave nueva. La misma llave es para cuando no recibiste ninguna respuesta (red caída o timeout). Si no mandaste Idempotency-Key, no repitas: consulta primero si quedó hecha. Códigos: `internal/error`. */
        ServerErrorIdempotent: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getCharges: {
        parameters: {
            query?: {
                status?: "PENDING" | "APPROVED" | "DECLINED" | "VOIDED" | "ERROR" | "REFUNDED" | "EXPIRED" | "ABANDONED";
                q?: string;
                /** @description En la API pública se ignora: el modo lo define la llave (wk_test_ / wk_live_). */
                mode?: "test" | "live";
                method?: "card" | "pse" | "nequi" | "daviplata" | "transfiya" | "efecty" | "bancolombia" | "cash";
                source?: "link" | "token" | "api" | "plugin" | "checkout";
                dateFrom?: string;
                dateTo?: string;
                amountMin?: number;
                amountMax?: number;
                page?: number;
                pageSize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "items": [
                     *           {
                     *             "id": "9b4a2c1e-6d3f-4a8b-b2c5-1e7f9a0d3c41",
                     *             "provider": "procesador",
                     *             "amount": 50000,
                     *             "currency": "COP",
                     *             "reference": "Pedido 1001",
                     *             "description": "Camiseta talla M",
                     *             "status": "APPROVED",
                     *             "checkoutState": "PAYMENT_SUBMITTED",
                     *             "checkoutOpenedAt": "2026-12-01T15:05:10.000Z",
                     *             "checkoutSubmittedAt": "2026-12-01T15:06:02.000Z",
                     *             "checkoutLeftAt": null,
                     *             "paymentMethod": "card",
                     *             "providerTxId": "4f9c2a7e1b3d4c5e8a6b9d0f2e1c3a5b",
                     *             "customerEmail": "ana@correo.com",
                     *             "customerFirstName": "Ana",
                     *             "customerLastName": "Pérez",
                     *             "customerDocType": "CC",
                     *             "customerDocNumber": "1020304050",
                     *             "customerPhone": "3001234567",
                     *             "customerCity": null,
                     *             "customerAddress": null,
                     *             "authNumber": "084512",
                     *             "cardBrand": "VISA",
                     *             "cardLast4": "0326",
                     *             "cus": null,
                     *             "bank": null,
                     *             "detailedStatus": "AUTHORISED",
                     *             "acquirerResponseCode": null,
                     *             "acquirerResponseMessage": null,
                     *             "cardPan": "457562******0326",
                     *             "cardType": "CREDIT",
                     *             "cardCountry": "CO",
                     *             "installments": 1,
                     *             "ipAddress": null,
                     *             "refundedAmount": 0,
                     *             "winoraFee": 1450,
                     *             "returnUrl": "https://tu-sitio.com/gracias",
                     *             "allowedMethods": null,
                     *             "mode": "test",
                     *             "source": "api",
                     *             "createdAt": "2026-12-01T15:04:05.000Z",
                     *             "updatedAt": "2026-12-01T15:06:09.000Z"
                     *           }
                     *         ],
                     *         "meta": {
                     *           "page": 1,
                     *           "pageSize": 25,
                     *           "total": 1,
                     *           "totalPages": 1
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: {
                            items: components["schemas"]["Transaction"][];
                            meta: components["schemas"]["PageMeta"];
                        };
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    postCharges: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                    amount: number;
                    /**
                     * @default COP
                     * @enum {string}
                     */
                    currency?: "COP";
                    /**
                     * @description En la API pública se ignora: el modo lo define la llave (wk_test_ / wk_live_).
                     * @enum {string}
                     */
                    mode?: "test" | "live";
                    reference: string;
                    description?: string;
                    /** Format: email */
                    customerEmail: string;
                    customerFirstName?: string;
                    customerLastName?: string;
                    /** @enum {string} */
                    customerDocType?: "CC" | "NIT" | "CE" | "TI" | "PP";
                    customerDocNumber?: string;
                    /** @description Opcional. Se aceptan espacios, guiones, puntos y paréntesis («300 123 4567»). Si no es un teléfono de 7 a 15 dígitos se ignora; nunca rechaza el cobro. */
                    customerPhone?: string;
                    customerCity?: string;
                    customerAddress?: string;
                    idempotencyKey?: string;
                    saveCard?: boolean;
                    /**
                     * Format: uuid
                     * @description Cobrar a una tarjeta ya guardada en Winora. Tiene que ser de tu comercio (si no, 404 token/not-found) y del mismo modo que tu llave (si no, 409 token/mode-mismatch).
                     */
                    paymentTokenId?: string;
                    /** Format: uri */
                    returnUrl?: string;
                    /**
                     * Format: uri
                     * @description Página de tu sitio para quien sale del checkout sin terminar de pagar (por ejemplo, el carrito). Con este campo el checkout muestra «Volver al comercio» antes de pagar. Salir no anula el cobro: consulta su estado antes de crear otro.
                     */
                    cancelUrl?: string;
                    /** @description Medios que ve el comprador en el checkout de este cobro: "card" (tarjeta) y/o "pse". Se cruzan con los medios que tu comercio tiene activos en el modo de la llave; si ninguno queda activo, la creación responde 400 (payment/no-allowed-methods). saveCard y paymentTokenId necesitan "card" (si no, 400 payment/allowed-methods-need-card). Si lo que pides está suspendido por Winora en tu comercio, responde 422 (payment-method/suspended). Sin el campo, o con null, se ofrecen todos tus medios activos. */
                    allowedMethods?: ("card" | "pse")[] | null;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "transaction": {
                     *           "id": "9b4a2c1e-6d3f-4a8b-b2c5-1e7f9a0d3c41",
                     *           "provider": "procesador",
                     *           "amount": 50000,
                     *           "currency": "COP",
                     *           "reference": "Pedido 1001",
                     *           "description": "Camiseta talla M",
                     *           "status": "PENDING",
                     *           "checkoutState": null,
                     *           "checkoutOpenedAt": null,
                     *           "checkoutSubmittedAt": null,
                     *           "checkoutLeftAt": null,
                     *           "paymentMethod": null,
                     *           "providerTxId": null,
                     *           "customerEmail": "ana@correo.com",
                     *           "customerFirstName": "Ana",
                     *           "customerLastName": "Pérez",
                     *           "customerDocType": "CC",
                     *           "customerDocNumber": "1020304050",
                     *           "customerPhone": "3001234567",
                     *           "customerCity": null,
                     *           "customerAddress": null,
                     *           "authNumber": null,
                     *           "cardBrand": null,
                     *           "cardLast4": null,
                     *           "cus": null,
                     *           "bank": null,
                     *           "detailedStatus": null,
                     *           "acquirerResponseCode": null,
                     *           "acquirerResponseMessage": null,
                     *           "cardPan": null,
                     *           "cardType": null,
                     *           "cardCountry": null,
                     *           "installments": null,
                     *           "ipAddress": null,
                     *           "refundedAmount": 0,
                     *           "winoraFee": 1450,
                     *           "returnUrl": "https://tu-sitio.com/gracias",
                     *           "allowedMethods": null,
                     *           "mode": "test",
                     *           "source": "api",
                     *           "createdAt": "2026-12-01T15:04:05.000Z",
                     *           "updatedAt": "2026-12-01T15:04:05.000Z"
                     *         },
                     *         "checkoutUrl": "https://secure.winorapay.com/checkout/9b4a2c1e-6d3f-4a8b-b2c5-1e7f9a0d3c41"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Charge"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`, `payment/invalid-customer-email`, `payment/allowed-methods-need-card`, `payment/no-allowed-methods`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description La cuenta todavía no puede cobrar en producción, o dejó de operar. Códigos: `gateway/awaiting-credentials`, `org/suspended`, `org/closed`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción); o a tu cuenta le falta la configuración de cobro para el modo de la llave. Códigos: `token/not-found`, `platform-credentials/not-configured`, `acquirer/not-connected`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con un cobro que ya existe con esa Idempotency-Key, o el comercio todavía no puede cobrar en el modo de la llave. Códigos: `payment/in-review`, `payment/sent-to-bank`, `payment/already-processed`, `payment/idempotency-mismatch`, `token/mode-mismatch`, `acquirer/not-validated`, `acquirer/live-credentials-missing`, `acquirer/no-methods`, `acquirer/methods-suspended`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Winora no deja crear este cobro: lo frenó una regla de riesgo o el medio de pago está suspendido en tu comercio (mira error.code). No reintentes enseguida: repetirlo de inmediato da el mismo error. Códigos: `payment-method/suspended`, `risk_blocked`. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Demasiadas peticiones, o el antifraude está ocupado con otros cobros del mismo correo o IP: espera (Retry-After, si viene) y reintenta con la misma Idempotency-Key. Códigos: `risk/busy`, `api/too-many-failed-attempts`, `api/rate-limited`. */
            429: {
                headers: {
                    /** @description Segundos a esperar antes de repetir la petición. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description La pasarela no respondió a tiempo o rechazó el pago: el cobro queda en ERROR. Búscalo antes de crear otro con una llave nueva, y no lo crees si ya entregaste el checkoutUrl de ese cobro: un ERROR todavía puede aprobarse tarde. Códigos: `payment/provider-error`. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falla de Winora. Repite con la misma Idempotency-Key y los mismos datos: si el cobro alcanzó a crearse te devuelve ese mismo cobro (o el error que corresponda a su estado); si no, lo crea. No uses una llave nueva sin buscar antes el cobro (GET /charges?q= con tu reference). Si no mandaste Idempotency-Key, no repitas: busca primero el cobro. Códigos: `crypto/unknown-key`, `crypto/decrypt-failed`, `internal/error`. */
            "5XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getChargesId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "9b4a2c1e-6d3f-4a8b-b2c5-1e7f9a0d3c41",
                     *         "provider": "procesador",
                     *         "amount": 50000,
                     *         "currency": "COP",
                     *         "reference": "Pedido 1001",
                     *         "description": "Camiseta talla M",
                     *         "status": "APPROVED",
                     *         "checkoutState": "PAYMENT_SUBMITTED",
                     *         "checkoutOpenedAt": "2026-12-01T15:05:10.000Z",
                     *         "checkoutSubmittedAt": "2026-12-01T15:06:02.000Z",
                     *         "checkoutLeftAt": null,
                     *         "paymentMethod": "card",
                     *         "providerTxId": "4f9c2a7e1b3d4c5e8a6b9d0f2e1c3a5b",
                     *         "customerEmail": "ana@correo.com",
                     *         "customerFirstName": "Ana",
                     *         "customerLastName": "Pérez",
                     *         "customerDocType": "CC",
                     *         "customerDocNumber": "1020304050",
                     *         "customerPhone": "3001234567",
                     *         "customerCity": null,
                     *         "customerAddress": null,
                     *         "authNumber": "084512",
                     *         "cardBrand": "VISA",
                     *         "cardLast4": "0326",
                     *         "cus": null,
                     *         "bank": null,
                     *         "detailedStatus": "AUTHORISED",
                     *         "acquirerResponseCode": null,
                     *         "acquirerResponseMessage": null,
                     *         "cardPan": "457562******0326",
                     *         "cardType": "CREDIT",
                     *         "cardCountry": "CO",
                     *         "installments": 1,
                     *         "ipAddress": null,
                     *         "refundedAmount": 0,
                     *         "winoraFee": 1450,
                     *         "returnUrl": "https://tu-sitio.com/gracias",
                     *         "allowedMethods": null,
                     *         "mode": "test",
                     *         "source": "api",
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:06:09.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Transaction"];
                    };
                };
            };
            400: components["responses"]["InvalidId"];
            401: components["responses"]["Unauthorized"];
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `payment/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    getChargesIdRefunds: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": [
                     *         {
                     *           "id": "c7e1a9d2-4b6f-4e3a-8c5d-2f1b7a9e6d30",
                     *           "transactionId": "9b4a2c1e-6d3f-4a8b-b2c5-1e7f9a0d3c41",
                     *           "amount": 20000,
                     *           "reason": "Devolución parcial",
                     *           "status": "approved",
                     *           "providerRefundId": "8d2e4f6a0b1c3d5e7f9a1b2c3d4e5f6a",
                     *           "createdAt": "2026-12-02T10:00:00.000Z"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Refund"][];
                    };
                };
            };
            400: components["responses"]["InvalidId"];
            401: components["responses"]["Unauthorized"];
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    postChargesIdRefunds: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                    amount?: number;
                    reason?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "c7e1a9d2-4b6f-4e3a-8c5d-2f1b7a9e6d30",
                     *         "transactionId": "9b4a2c1e-6d3f-4a8b-b2c5-1e7f9a0d3c41",
                     *         "amount": 20000,
                     *         "reason": "Devolución parcial",
                     *         "status": "pending",
                     *         "providerRefundId": null,
                     *         "createdAt": "2026-12-02T10:00:00.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Refund"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`, `refund/invalid-amount`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción); o a tu cuenta le falta la configuración de cobro para el modo de la llave. Códigos: `payment/not-found`, `acquirer/not-connected`, `platform-credentials/not-configured`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado del cobro o de otro reembolso, o la Idempotency-Key ya se usó para otro reembolso. Códigos: `refund/idempotency-mismatch`, `refund/not-refundable`, `refund/no-provider-tx`, `refund/pending-confirmation`, `refund/provider-mismatch`, `refund/concurrent-conflict`, `acquirer/not-validated`, `acquirer/live-credentials-missing`, `acquirer/no-methods`, `acquirer/methods-suspended`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            /** @description La pasarela no respondió o rechazó el reembolso. Si la pasarela no contesta a tiempo al reembolsar, no es error: responde 201 con status "pending". Códigos: `refund/provider-error`. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Falla de Winora. Puede pasar con el dinero ya devuelto: antes de reintentar, revisa GET /charges/{id}/refunds. Con la misma Idempotency-Key recibes el reembolso registrado, no uno nuevo. Códigos: `crypto/unknown-key`, `crypto/decrypt-failed`, `internal/error`. */
            "5XX": {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    postDebtors: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    fullName: string;
                    /** @enum {string} */
                    docType?: "CC" | "NIT" | "CE" | "TI" | "PP";
                    docNumber?: string;
                    /** Format: email */
                    email?: string;
                    phone?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "a2b4c6d8-e0f1-4a3b-8c5d-7e9f1a2b3c4d",
                     *         "fullName": "Ana Pérez",
                     *         "docType": "CC",
                     *         "docNumber": "1020304050",
                     *         "email": "ana@correo.com",
                     *         "phone": "3001234567",
                     *         "statementUrl": "https://secure.winorapay.com/cartera/estado/p7Hq2Lm9Xc4Vb1Nz"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Debtor"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Cartera no está activo o está restringido por mora. Códigos: `collections/module-not-active`, `modules/restricted`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`, `collections/debtor-has-live-debts`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    getReceivables: {
        parameters: {
            query?: {
                externalRef?: string;
                status?: "open" | "partially_paid" | "paid" | "voided";
                debtorDoc?: string;
                dueFrom?: string;
                dueTo?: string;
                page?: number;
                pageSize?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "items": [
                     *           {
                     *             "id": "3d8f6a2b-1c4e-4b7a-9f0d-6e2c8a5b1f47",
                     *             "externalRef": "FAC-1001",
                     *             "concept": "Cuota de diciembre",
                     *             "amount": 120000,
                     *             "chargesTotal": 0,
                     *             "discountTotal": 0,
                     *             "balance": 120000,
                     *             "currency": "COP",
                     *             "dueDate": "2026-12-31",
                     *             "status": "open",
                     *             "overdue": false,
                     *             "mode": "test",
                     *             "project": null,
                     *             "debtor": {
                     *               "id": "a2b4c6d8-e0f1-4a3b-8c5d-7e9f1a2b3c4d",
                     *               "fullName": "Ana Pérez",
                     *               "docType": "CC",
                     *               "docNumber": "1020304050",
                     *               "email": "ana@correo.com",
                     *               "phone": "3001234567"
                     *             },
                     *             "form": null,
                     *             "payUrl": "https://secure.winorapay.com/cartera/k3Jd8sQ2mX9vL0pZ",
                     *             "paymentInReview": false,
                     *             "paidAt": null,
                     *             "voidedAt": null,
                     *             "createdAt": "2026-12-01T15:04:05.000Z"
                     *           }
                     *         ],
                     *         "meta": {
                     *           "page": 1,
                     *           "pageSize": 25,
                     *           "total": 1,
                     *           "totalPages": 1
                     *         }
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: {
                            items: components["schemas"]["Receivable"][];
                            meta: components["schemas"]["PageMeta"];
                        };
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Cartera no está activo. Códigos: `collections/module-not-active`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    postReceivables: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    debtor: {
                        fullName: string;
                        /** @enum {string} */
                        docType?: "CC" | "NIT" | "CE" | "TI" | "PP";
                        docNumber?: string;
                        /** Format: email */
                        email?: string;
                        phone?: string;
                    } & {
                        [key: string]: unknown;
                    };
                    projectCode?: string;
                    concept: string;
                    externalRef?: string;
                    /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                    amount: number;
                    dueDate: string;
                    lateTiers?: ({
                        offsetDays: number;
                        /** @enum {string} */
                        kind: "fixed" | "percent";
                        value: number;
                    } & {
                        [key: string]: unknown;
                    })[];
                    amountOptions?: ({
                        label: string;
                        /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                        amount: number;
                        /**
                         * @description 'partial' (abono, lo de siempre; es el valor si no se envía) o 'early' (pronto pago: salda la deuda si se paga a más tardar en validUntil; la diferencia queda en discountTotal). El pronto pago lo habilita Winora: si no está habilitado responde 403 collections/early-discount-not-enabled.
                         * @enum {string}
                         */
                        kind?: "partial" | "early";
                        /** @description Último día (inclusive, hora de Colombia) en que vale el pronto pago, AAAA-MM-DD. Obligatorio en 'early'; solo va en 'early'. */
                        validUntil?: string;
                    } & {
                        [key: string]: unknown;
                    })[];
                    /** @description Avisar por correo al deudor que tiene un cobro nuevo. Sin este campo se usa lo que el comercio configuró en su panel para la API. Solo en modo real y si Winora habilitó los avisos al comercio; respeta la Ley 2300 (horario y un contacto por semana). */
                    notify?: boolean;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "3d8f6a2b-1c4e-4b7a-9f0d-6e2c8a5b1f47",
                     *         "externalRef": "FAC-1001",
                     *         "concept": "Cuota de diciembre",
                     *         "amount": 120000,
                     *         "chargesTotal": 0,
                     *         "discountTotal": 0,
                     *         "balance": 120000,
                     *         "currency": "COP",
                     *         "dueDate": "2026-12-31",
                     *         "status": "open",
                     *         "overdue": false,
                     *         "mode": "test",
                     *         "project": null,
                     *         "debtor": {
                     *           "id": "a2b4c6d8-e0f1-4a3b-8c5d-7e9f1a2b3c4d",
                     *           "fullName": "Ana Pérez",
                     *           "docType": "CC",
                     *           "docNumber": "1020304050",
                     *           "email": "ana@correo.com",
                     *           "phone": "3001234567"
                     *         },
                     *         "form": null,
                     *         "payUrl": "https://secure.winorapay.com/cartera/k3Jd8sQ2mX9vL0pZ",
                     *         "paymentInReview": false,
                     *         "paidAt": null,
                     *         "voidedAt": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`, `collections/option-not-below-amount`, `collections/option-below-min`, `collections/surcharge-over-cap`, `collections/early-after-due`, `collections/early-in-past`, `collections/project-not-found`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Cartera no está activo o está restringido por mora, o pediste algo (recargos, pronto pago, montos a escoger) que Winora no le ha habilitado a tu cuenta. Códigos: `collections/module-not-active`, `modules/restricted`, `collections/late-charges-not-enabled`, `collections/early-discount-not-enabled`, `collections/advanced-payments-not-enabled`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`, `collections/external-ref-taken`, `collections/debtor-has-live-debts`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    getReceivablesId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "3d8f6a2b-1c4e-4b7a-9f0d-6e2c8a5b1f47",
                     *         "externalRef": "FAC-1001",
                     *         "concept": "Cuota de diciembre",
                     *         "amount": 120000,
                     *         "chargesTotal": 0,
                     *         "discountTotal": 0,
                     *         "balance": 70000,
                     *         "currency": "COP",
                     *         "dueDate": "2026-12-31",
                     *         "status": "partially_paid",
                     *         "overdue": false,
                     *         "mode": "test",
                     *         "project": null,
                     *         "debtor": {
                     *           "id": "a2b4c6d8-e0f1-4a3b-8c5d-7e9f1a2b3c4d",
                     *           "fullName": "Ana Pérez",
                     *           "docType": "CC",
                     *           "docNumber": "1020304050",
                     *           "email": "ana@correo.com",
                     *           "phone": "3001234567"
                     *         },
                     *         "form": null,
                     *         "payUrl": "https://secure.winorapay.com/cartera/k3Jd8sQ2mX9vL0pZ",
                     *         "paymentInReview": false,
                     *         "paidAt": null,
                     *         "voidedAt": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            400: components["responses"]["InvalidId"];
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Cartera no está activo. Códigos: `collections/module-not-active`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `collections/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    patchReceivablesId: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    concept?: string;
                    externalRef?: string | null;
                    /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                    amount?: number;
                    dueDate?: string;
                    lateTiers?: ({
                        offsetDays: number;
                        /** @enum {string} */
                        kind: "fixed" | "percent";
                        value: number;
                    } & {
                        [key: string]: unknown;
                    })[];
                    amountOptions?: ({
                        label: string;
                        /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                        amount: number;
                        /**
                         * @description 'partial' (abono, lo de siempre; es el valor si no se envía) o 'early' (pronto pago: salda la deuda si se paga a más tardar en validUntil; la diferencia queda en discountTotal). El pronto pago lo habilita Winora: si no está habilitado responde 403 collections/early-discount-not-enabled.
                         * @enum {string}
                         */
                        kind?: "partial" | "early";
                        /** @description Último día (inclusive, hora de Colombia) en que vale el pronto pago, AAAA-MM-DD. Obligatorio en 'early'; solo va en 'early'. */
                        validUntil?: string;
                    } & {
                        [key: string]: unknown;
                    })[];
                    projectCode?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "3d8f6a2b-1c4e-4b7a-9f0d-6e2c8a5b1f47",
                     *         "externalRef": "FAC-1001",
                     *         "concept": "Cuota de diciembre (corregida)",
                     *         "amount": 120000,
                     *         "chargesTotal": 0,
                     *         "discountTotal": 0,
                     *         "balance": 120000,
                     *         "currency": "COP",
                     *         "dueDate": "2026-12-31",
                     *         "status": "open",
                     *         "overdue": false,
                     *         "mode": "test",
                     *         "project": null,
                     *         "debtor": {
                     *           "id": "a2b4c6d8-e0f1-4a3b-8c5d-7e9f1a2b3c4d",
                     *           "fullName": "Ana Pérez",
                     *           "docType": "CC",
                     *           "docNumber": "1020304050",
                     *           "email": "ana@correo.com",
                     *           "phone": "3001234567"
                     *         },
                     *         "form": null,
                     *         "payUrl": "https://secure.winorapay.com/cartera/k3Jd8sQ2mX9vL0pZ",
                     *         "paymentInReview": false,
                     *         "paidAt": null,
                     *         "voidedAt": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`, `collections/amount-below-paid`, `collections/option-not-below-amount`, `collections/option-below-min`, `collections/surcharge-over-cap`, `collections/early-after-due`, `collections/early-in-past`, `collections/project-not-found`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Cartera no está activo o está restringido por mora, o pediste algo (recargos, pronto pago, montos a escoger) que Winora no le ha habilitado a tu cuenta. Códigos: `collections/module-not-active`, `modules/restricted`, `collections/late-charges-not-enabled`, `collections/early-discount-not-enabled`, `collections/advanced-payments-not-enabled`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `collections/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`, `collections/not-editable`, `collections/payment-in-review`, `collections/changed-meanwhile`, `collections/external-ref-taken`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    postReceivablesIdPayments: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                    amount: number;
                    /** @enum {string} */
                    method: "cash" | "transfer" | "deposit" | "card_terminal" | "other";
                    paidOn: string;
                    note?: string;
                    /** @description Enviar el comprobante del pago al correo registrado del deudor, 10 minutos después (quitar el pago antes lo cancela). Sin valor: el ajuste del comercio. */
                    sendReceipt?: boolean;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "3d8f6a2b-1c4e-4b7a-9f0d-6e2c8a5b1f47",
                     *         "externalRef": "FAC-1001",
                     *         "concept": "Cuota de diciembre",
                     *         "amount": 120000,
                     *         "chargesTotal": 0,
                     *         "discountTotal": 0,
                     *         "balance": 0,
                     *         "currency": "COP",
                     *         "dueDate": "2026-12-31",
                     *         "status": "paid",
                     *         "overdue": false,
                     *         "mode": "test",
                     *         "project": null,
                     *         "debtor": {
                     *           "id": "a2b4c6d8-e0f1-4a3b-8c5d-7e9f1a2b3c4d",
                     *           "fullName": "Ana Pérez",
                     *           "docType": "CC",
                     *           "docNumber": "1020304050",
                     *           "email": "ana@correo.com",
                     *           "phone": "3001234567"
                     *         },
                     *         "form": null,
                     *         "payUrl": null,
                     *         "paymentInReview": false,
                     *         "paidAt": "2026-12-05T14:20:00.000Z",
                     *         "voidedAt": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`, `collections/future-payment`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Cartera no está activo. Códigos: `collections/module-not-active`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `collections/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`, `collections/amount-exceeds-balance`, `collections/not-payable`, `collections/payment-in-review`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    postReceivablesIdVoid: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "3d8f6a2b-1c4e-4b7a-9f0d-6e2c8a5b1f47",
                     *         "externalRef": "FAC-1001",
                     *         "concept": "Cuota de diciembre",
                     *         "amount": 120000,
                     *         "chargesTotal": 0,
                     *         "discountTotal": 0,
                     *         "balance": 120000,
                     *         "currency": "COP",
                     *         "dueDate": "2026-12-31",
                     *         "status": "voided",
                     *         "overdue": false,
                     *         "mode": "test",
                     *         "project": null,
                     *         "debtor": {
                     *           "id": "a2b4c6d8-e0f1-4a3b-8c5d-7e9f1a2b3c4d",
                     *           "fullName": "Ana Pérez",
                     *           "docType": "CC",
                     *           "docNumber": "1020304050",
                     *           "email": "ana@correo.com",
                     *           "phone": "3001234567"
                     *         },
                     *         "form": null,
                     *         "payUrl": null,
                     *         "paymentInReview": false,
                     *         "paidAt": null,
                     *         "voidedAt": "2026-12-05T14:20:00.000Z",
                     *         "createdAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `request/invalid-idempotency-key`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Cartera no está activo o está restringido por mora. Códigos: `collections/module-not-active`, `modules/restricted`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `collections/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/in-progress`, `request/indeterminate`, `collections/not-voidable`, `collections/payment-in-review`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    postReceivablesBatch: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    items: ({
                        debtor: {
                            fullName: string;
                            /** @enum {string} */
                            docType?: "CC" | "NIT" | "CE" | "TI" | "PP";
                            docNumber?: string;
                            /** Format: email */
                            email?: string;
                            phone?: string;
                        } & {
                            [key: string]: unknown;
                        };
                        projectCode?: string;
                        concept: string;
                        externalRef?: string;
                        /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                        amount: number;
                        dueDate: string;
                        lateTiers?: ({
                            offsetDays: number;
                            /** @enum {string} */
                            kind: "fixed" | "percent";
                            value: number;
                        } & {
                            [key: string]: unknown;
                        })[];
                        amountOptions?: ({
                            label: string;
                            /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                            amount: number;
                            /**
                             * @description 'partial' (abono, lo de siempre; es el valor si no se envía) o 'early' (pronto pago: salda la deuda si se paga a más tardar en validUntil; la diferencia queda en discountTotal). El pronto pago lo habilita Winora: si no está habilitado responde 403 collections/early-discount-not-enabled.
                             * @enum {string}
                             */
                            kind?: "partial" | "early";
                            /** @description Último día (inclusive, hora de Colombia) en que vale el pronto pago, AAAA-MM-DD. Obligatorio en 'early'; solo va en 'early'. */
                            validUntil?: string;
                        } & {
                            [key: string]: unknown;
                        })[];
                        /** @description Avisar por correo al deudor que tiene un cobro nuevo. Sin este campo se usa lo que el comercio configuró en su panel para la API. Solo en modo real y si Winora habilitó los avisos al comercio; respeta la Ley 2300 (horario y un contacto por semana). */
                        notify?: boolean;
                    } & {
                        [key: string]: unknown;
                    })[];
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "created": 1,
                     *         "failed": 1,
                     *         "items": [
                     *           {
                     *             "index": 0,
                     *             "ok": true,
                     *             "receivable": {
                     *               "id": "3d8f6a2b-1c4e-4b7a-9f0d-6e2c8a5b1f47",
                     *               "externalRef": "FAC-1001",
                     *               "concept": "Cuota de diciembre",
                     *               "amount": 120000,
                     *               "chargesTotal": 0,
                     *               "discountTotal": 0,
                     *               "balance": 120000,
                     *               "currency": "COP",
                     *               "dueDate": "2026-12-31",
                     *               "status": "open",
                     *               "overdue": false,
                     *               "mode": "test",
                     *               "project": null,
                     *               "debtor": {
                     *                 "id": "a2b4c6d8-e0f1-4a3b-8c5d-7e9f1a2b3c4d",
                     *                 "fullName": "Ana Pérez",
                     *                 "docType": "CC",
                     *                 "docNumber": "1020304050",
                     *                 "email": "ana@correo.com",
                     *                 "phone": "3001234567"
                     *               },
                     *               "form": null,
                     *               "payUrl": "https://secure.winorapay.com/cartera/k3Jd8sQ2mX9vL0pZ",
                     *               "paymentInReview": false,
                     *               "paidAt": null,
                     *               "voidedAt": null,
                     *               "createdAt": "2026-12-01T15:04:05.000Z"
                     *             }
                     *           },
                     *           {
                     *             "index": 1,
                     *             "ok": false,
                     *             "error": {
                     *               "code": "collections/external-ref-taken",
                     *               "message": "Ya hay una deuda con la referencia FAC-1002. Usa otra o anula la anterior."
                     *             }
                     *           }
                     *         ]
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["ReceivablesBatchResult"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Cartera no está activo o está restringido por mora. Códigos: `collections/module-not-active`, `modules/restricted`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    getSubscriptionPlans: {
        parameters: {
            query?: {
                includeInactive?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": [
                     *         {
                     *           "id": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *           "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *           "name": "Plan mensual",
                     *           "description": "Acceso completo, se cobra cada mes",
                     *           "amountMinor": 49900,
                     *           "currency": "COP",
                     *           "interval": "month",
                     *           "intervalCount": 1,
                     *           "active": true,
                     *           "allowedMethods": [
                     *             "card"
                     *           ],
                     *           "imageUrl": null,
                     *           "maxSubscribers": null,
                     *           "createdAt": "2026-12-01T15:04:05.000Z",
                     *           "updatedAt": "2026-12-01T15:04:05.000Z"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["SubscriptionPlan"][];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    postSubscriptionPlans: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    /** @description Hasta 2000 caracteres. La página /subscribe respeta los saltos de línea. */
                    description?: string;
                    /** @description Solo una imagen subida desde el panel de Winora (PNG, JPG o WebP, hasta 5 MB). Otra URL responde 400 plan/image-not-allowed; un archivo que ya no está, plan/image-not-found; otro tipo, plan/image-type-not-allowed; más pesado, plan/image-too-large. */
                    imageUrl?: string | null;
                    /** @description Cupos: máximo de suscriptores a la vez (activas, en mora y en pausa), de 1 a 1.000.000. null u omitido = ilimitado. Con el plan lleno, crear una suscripción o cambiarse a él responde 409 plan/full. */
                    maxSubscribers?: number | null;
                    /** @description Pesos colombianos enteros (no centavos): 50000 son $50.000. */
                    amountMinor: number;
                    /** @default COP */
                    currency?: string;
                    /** @enum {string} */
                    interval: "day" | "week" | "month" | "year";
                    /** @default 1 */
                    intervalCount?: number;
                    /**
                     * @description Se acepta por compatibilidad y se ignora: el plan siempre queda con ["card"].
                     * @default [
                     *       "card"
                     *     ]
                     */
                    allowedMethods?: string[];
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *         "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *         "name": "Plan mensual",
                     *         "description": "Acceso completo, se cobra cada mes",
                     *         "amountMinor": 49900,
                     *         "currency": "COP",
                     *         "interval": "month",
                     *         "intervalCount": 1,
                     *         "active": true,
                     *         "allowedMethods": [
                     *           "card"
                     *         ],
                     *         "imageUrl": null,
                     *         "maxSubscribers": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`, `plan/image-not-allowed`, `plan/image-not-found`, `plan/image-type-not-allowed`, `plan/image-too-large`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Suscripciones no está activo o está restringido por mora. Códigos: `subscriptions/module-not-active`, `modules/restricted`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    getSubscriptionPlansPlanId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                planId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *         "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *         "name": "Plan mensual",
                     *         "description": "Acceso completo, se cobra cada mes",
                     *         "amountMinor": 49900,
                     *         "currency": "COP",
                     *         "interval": "month",
                     *         "intervalCount": 1,
                     *         "active": true,
                     *         "allowedMethods": [
                     *           "card"
                     *         ],
                     *         "imageUrl": null,
                     *         "maxSubscribers": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
            400: components["responses"]["InvalidId"];
            401: components["responses"]["Unauthorized"];
            /** @description No existe o no es de tu cuenta (los planes sirven en los dos modos). Códigos: `plan/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    getSubscriptions: {
        parameters: {
            query?: {
                planId?: string;
                status?: "active" | "past_due" | "paused" | "canceled";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": [
                     *         {
                     *           "id": "e5d4c3b2-a1f0-4e9d-8c7b-6a5f4e3d2c1b",
                     *           "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *           "planId": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *           "status": "active",
                     *           "customerEmail": "cliente@correo.com",
                     *           "customerFirstName": "Ana",
                     *           "customerLastName": "Pérez",
                     *           "customerPhone": "3001234567",
                     *           "customerDocType": "CC",
                     *           "customerDocNumber": "1020304050",
                     *           "paymentTokenId": null,
                     *           "mode": "test",
                     *           "currentPeriodStart": "2026-12-01T00:00:00.000Z",
                     *           "currentPeriodEnd": "2027-01-01T00:00:00.000Z",
                     *           "nextBillingDate": "2027-01-01T00:00:00.000Z",
                     *           "cancelAtPeriodEnd": false,
                     *           "canceledAt": null,
                     *           "failedAttemptCount": 0,
                     *           "pastDueSince": null,
                     *           "createdAt": "2026-12-01T15:04:05.000Z",
                     *           "updatedAt": "2026-12-01T15:04:05.000Z"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"][];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `subscription/invalid-status`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    postSubscriptions: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    planId: string;
                    /** Format: email */
                    customerEmail: string;
                    customerFirstName?: string;
                    customerLastName?: string;
                    customerPhone?: string;
                    customerDocType?: string;
                    customerDocNumber?: string;
                    /**
                     * Format: uuid
                     * @description Tarjeta ya guardada del cliente en Winora, del mismo correo (si no, 409 token/customer-mismatch) y del mismo modo que tu llave (si no, 409 token/mode-mismatch). Sin ella la suscripción no tiene con qué cobrarse y queda en mora en la primera corrida: lo normal es que el cliente se suscriba en la página alojada /subscribe/<planId>.
                     */
                    paymentTokenId?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "e5d4c3b2-a1f0-4e9d-8c7b-6a5f4e3d2c1b",
                     *         "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *         "planId": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *         "status": "active",
                     *         "customerEmail": "cliente@correo.com",
                     *         "customerFirstName": "Ana",
                     *         "customerLastName": "Pérez",
                     *         "customerPhone": "3001234567",
                     *         "customerDocType": "CC",
                     *         "customerDocNumber": "1020304050",
                     *         "paymentTokenId": null,
                     *         "mode": "test",
                     *         "currentPeriodStart": "2026-12-01T00:00:00.000Z",
                     *         "currentPeriodEnd": "2027-01-01T00:00:00.000Z",
                     *         "nextBillingDate": "2027-01-01T00:00:00.000Z",
                     *         "cancelAtPeriodEnd": false,
                     *         "canceledAt": null,
                     *         "failedAttemptCount": 0,
                     *         "pastDueSince": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description El módulo de Suscripciones no está activo o está restringido por mora. Códigos: `subscriptions/module-not-active`, `modules/restricted`. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `plan/not-found`, `token/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`, `plan/inactive`, `plan/full`, `token/customer-mismatch`, `token/mode-mismatch`, `token/reported-unauthorized`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Winora no deja crear esta suscripción: la frenó una regla de riesgo o el medio de pago está suspendido en tu comercio (mira error.code). No reintentes enseguida: repetirla de inmediato da el mismo error. Códigos: `payment-method/suspended`, `risk_blocked`. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    getSubscriptionsSubId: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                subId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "e5d4c3b2-a1f0-4e9d-8c7b-6a5f4e3d2c1b",
                     *         "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *         "planId": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *         "status": "active",
                     *         "customerEmail": "cliente@correo.com",
                     *         "customerFirstName": "Ana",
                     *         "customerLastName": "Pérez",
                     *         "customerPhone": "3001234567",
                     *         "customerDocType": "CC",
                     *         "customerDocNumber": "1020304050",
                     *         "paymentTokenId": null,
                     *         "mode": "test",
                     *         "currentPeriodStart": "2026-12-01T00:00:00.000Z",
                     *         "currentPeriodEnd": "2027-01-01T00:00:00.000Z",
                     *         "nextBillingDate": "2027-01-01T00:00:00.000Z",
                     *         "cancelAtPeriodEnd": false,
                     *         "canceledAt": null,
                     *         "failedAttemptCount": 0,
                     *         "pastDueSince": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            400: components["responses"]["InvalidId"];
            401: components["responses"]["Unauthorized"];
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `subscription/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    postSubscriptionsSubIdCancel: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path: {
                subId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @default true */
                    atPeriodEnd?: boolean;
                    reason?: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "e5d4c3b2-a1f0-4e9d-8c7b-6a5f4e3d2c1b",
                     *         "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *         "planId": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *         "status": "active",
                     *         "customerEmail": "cliente@correo.com",
                     *         "customerFirstName": "Ana",
                     *         "customerLastName": "Pérez",
                     *         "customerPhone": "3001234567",
                     *         "customerDocType": "CC",
                     *         "customerDocNumber": "1020304050",
                     *         "paymentTokenId": null,
                     *         "mode": "test",
                     *         "currentPeriodStart": "2026-12-01T00:00:00.000Z",
                     *         "currentPeriodEnd": "2027-01-01T00:00:00.000Z",
                     *         "nextBillingDate": "2027-01-01T00:00:00.000Z",
                     *         "cancelAtPeriodEnd": true,
                     *         "canceledAt": null,
                     *         "failedAttemptCount": 0,
                     *         "pastDueSince": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `subscription/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`, `subscription/state-changed`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    postSubscriptionsSubIdChangePlan: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path: {
                subId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** Format: uuid */
                    newPlanId: string;
                } & {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "e5d4c3b2-a1f0-4e9d-8c7b-6a5f4e3d2c1b",
                     *         "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *         "planId": "2c4e6a8b-0d1f-4e3a-9b5c-7d9f1b3d5e7a",
                     *         "status": "active",
                     *         "customerEmail": "cliente@correo.com",
                     *         "customerFirstName": "Ana",
                     *         "customerLastName": "Pérez",
                     *         "customerPhone": "3001234567",
                     *         "customerDocType": "CC",
                     *         "customerDocNumber": "1020304050",
                     *         "paymentTokenId": null,
                     *         "mode": "test",
                     *         "currentPeriodStart": "2026-12-01T00:00:00.000Z",
                     *         "currentPeriodEnd": "2027-01-01T00:00:00.000Z",
                     *         "nextBillingDate": "2027-01-01T00:00:00.000Z",
                     *         "cancelAtPeriodEnd": false,
                     *         "canceledAt": null,
                     *         "failedAttemptCount": 0,
                     *         "pastDueSince": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `validation/invalid-input`, `request/invalid-idempotency-key`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `subscription/not-found`, `plan/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key ya se usó con otros datos, sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/idempotency-mismatch`, `request/in-progress`, `request/indeterminate`, `subscription/canceled`, `plan/inactive`, `plan/full`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Una regla de riesgo de Winora no deja cambiar a ese plan. No reintentes enseguida: el motivo no se devuelve y repetirlo de inmediato da el mismo error. Códigos: `risk_blocked`. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    getSubscriptionsSubIdInvoices: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                subId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": [
                     *         {
                     *           "id": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
                     *           "subscriptionId": "e5d4c3b2-a1f0-4e9d-8c7b-6a5f4e3d2c1b",
                     *           "periodStart": "2026-12-01T00:00:00.000Z",
                     *           "periodEnd": "2027-01-01T00:00:00.000Z",
                     *           "amountMinor": 49900,
                     *           "currency": "COP",
                     *           "status": "paid",
                     *           "transactionId": "9b4a2c1e-6d3f-4a8b-b2c5-1e7f9a0d3c41",
                     *           "attemptCount": 1,
                     *           "nextAttemptAt": null,
                     *           "lastError": null,
                     *           "createdAt": "2026-12-01T15:04:05.000Z",
                     *           "updatedAt": "2026-12-01T15:04:05.000Z"
                     *         }
                     *       ]
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["SubscriptionInvoice"][];
                    };
                };
            };
            400: components["responses"]["InvalidId"];
            401: components["responses"]["Unauthorized"];
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `subscription/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorRead"];
        };
    };
    postSubscriptionsSubIdPause: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path: {
                subId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "e5d4c3b2-a1f0-4e9d-8c7b-6a5f4e3d2c1b",
                     *         "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *         "planId": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *         "status": "paused",
                     *         "customerEmail": "cliente@correo.com",
                     *         "customerFirstName": "Ana",
                     *         "customerLastName": "Pérez",
                     *         "customerPhone": "3001234567",
                     *         "customerDocType": "CC",
                     *         "customerDocNumber": "1020304050",
                     *         "paymentTokenId": null,
                     *         "mode": "test",
                     *         "currentPeriodStart": "2026-12-01T00:00:00.000Z",
                     *         "currentPeriodEnd": "2027-01-01T00:00:00.000Z",
                     *         "nextBillingDate": "2027-01-01T00:00:00.000Z",
                     *         "cancelAtPeriodEnd": false,
                     *         "canceledAt": null,
                     *         "failedAttemptCount": 0,
                     *         "pastDueSince": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `request/invalid-idempotency-key`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `subscription/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/in-progress`, `request/indeterminate`, `subscription/already-canceled`, `subscription/past-due`, `subscription/state-changed`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    postSubscriptionsSubIdResume: {
        parameters: {
            query?: never;
            header?: {
                /** @description Recomendada en toda escritura. Repetir la petición con la misma llave devuelve el mismo resultado en vez de crear otro. */
                "Idempotency-Key"?: string;
            };
            path: {
                subId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    /**
                     * @example {
                     *       "ok": true,
                     *       "data": {
                     *         "id": "e5d4c3b2-a1f0-4e9d-8c7b-6a5f4e3d2c1b",
                     *         "orgId": "5f0c2b8e-3a41-4c7d-9e12-7b6a1d4e8f20",
                     *         "planId": "7e3c1a5f-9b2d-4f6e-a8c0-4d1b6e9a2c58",
                     *         "status": "active",
                     *         "customerEmail": "cliente@correo.com",
                     *         "customerFirstName": "Ana",
                     *         "customerLastName": "Pérez",
                     *         "customerPhone": "3001234567",
                     *         "customerDocType": "CC",
                     *         "customerDocNumber": "1020304050",
                     *         "paymentTokenId": null,
                     *         "mode": "test",
                     *         "currentPeriodStart": "2026-12-01T00:00:00.000Z",
                     *         "currentPeriodEnd": "2027-01-01T00:00:00.000Z",
                     *         "nextBillingDate": "2027-01-01T00:00:00.000Z",
                     *         "cancelAtPeriodEnd": false,
                     *         "canceledAt": null,
                     *         "failedAttemptCount": 0,
                     *         "pastDueSince": null,
                     *         "createdAt": "2026-12-01T15:04:05.000Z",
                     *         "updatedAt": "2026-12-01T15:04:05.000Z"
                     *       }
                     *     }
                     */
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            /** @description Petición inválida: hay un dato que corregir antes de repetirla. Códigos: `request/invalid-idempotency-key`, `http/400`. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description No existe, no es de tu cuenta o es del otro modo (pruebas o producción). Códigos: `subscription/not-found`. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description Choca con el estado actual del recurso, o la Idempotency-Key sigue en curso o terminó en falla (request/indeterminate). Códigos: `request/in-progress`, `request/indeterminate`, `subscription/not-paused`, `subscription/card-update-in-progress`, `subscription/state-changed`. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            429: components["responses"]["TooManyRequests"];
            "5XX": components["responses"]["ServerErrorIdempotent"];
        };
    };
    webhookPaymentAbandoned: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "payment.abandoned";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "payment.abandoned";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        transaction: components["schemas"]["Transaction"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookPaymentApproved: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "payment.approved";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "payment.approved";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        transaction: components["schemas"]["Transaction"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookPaymentDeclined: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "payment.declined";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "payment.declined";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        transaction: components["schemas"]["Transaction"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookPaymentError: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "payment.error";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "payment.error";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        transaction: components["schemas"]["Transaction"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookPaymentExpired: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "payment.expired";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "payment.expired";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        transaction: components["schemas"]["Transaction"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookPaymentRefunded: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "payment.refunded";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "payment.refunded";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        transaction: components["schemas"]["Transaction"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookPaymentVoided: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "payment.voided";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "payment.voided";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        transaction: components["schemas"]["Transaction"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookReceivableCreated: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "receivable.created";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "receivable.created";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        receivable: components["schemas"]["Receivable"];
                        /**
                         * Format: uuid
                         * @description Id del cambio en el historial de la deuda. Es el mismo en cada reintento: úsalo para descartar repetidos.
                         */
                        eventId: string;
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookReceivableOverdue: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "receivable.overdue";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "receivable.overdue";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        receivable: components["schemas"]["Receivable"];
                        /**
                         * Format: uuid
                         * @description Id del cambio en el historial de la deuda. Es el mismo en cada reintento: úsalo para descartar repetidos.
                         */
                        eventId: string;
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookReceivablePaid: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "receivable.paid";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "receivable.paid";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        receivable: components["schemas"]["Receivable"];
                        /**
                         * Format: uuid
                         * @description Id del cambio en el historial de la deuda. Es el mismo en cada reintento: úsalo para descartar repetidos.
                         */
                        eventId: string;
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookReceivablePartiallyPaid: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "receivable.partially_paid";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "receivable.partially_paid";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        receivable: components["schemas"]["Receivable"];
                        /**
                         * Format: uuid
                         * @description Id del cambio en el historial de la deuda. Es el mismo en cada reintento: úsalo para descartar repetidos.
                         */
                        eventId: string;
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookReceivableReopened: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "receivable.reopened";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "receivable.reopened";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        receivable: components["schemas"]["Receivable"];
                        /**
                         * Format: uuid
                         * @description Id del cambio en el historial de la deuda. Es el mismo en cada reintento: úsalo para descartar repetidos.
                         */
                        eventId: string;
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookReceivableVoided: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "receivable.voided";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "receivable.voided";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        receivable: components["schemas"]["Receivable"];
                        /**
                         * Format: uuid
                         * @description Id del cambio en el historial de la deuda. Es el mismo en cada reintento: úsalo para descartar repetidos.
                         */
                        eventId: string;
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookSubscriptionCanceled: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "subscription.canceled";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "subscription.canceled";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        subscription: components["schemas"]["Subscription"];
                        invoice?: components["schemas"]["SubscriptionInvoice"];
                        plan?: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookSubscriptionCancellationScheduled: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "subscription.cancellation_scheduled";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "subscription.cancellation_scheduled";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        subscription: components["schemas"]["Subscription"];
                        invoice?: components["schemas"]["SubscriptionInvoice"];
                        plan?: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookSubscriptionCancellationUndone: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "subscription.cancellation_undone";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "subscription.cancellation_undone";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        subscription: components["schemas"]["Subscription"];
                        invoice?: components["schemas"]["SubscriptionInvoice"];
                        plan?: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookSubscriptionCharged: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "subscription.charged";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "subscription.charged";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        subscription: components["schemas"]["Subscription"];
                        invoice?: components["schemas"]["SubscriptionInvoice"];
                        plan?: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookSubscriptionCreated: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "subscription.created";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "subscription.created";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        subscription: components["schemas"]["Subscription"];
                        invoice?: components["schemas"]["SubscriptionInvoice"];
                        plan?: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookSubscriptionPaymentFailed: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "subscription.payment_failed";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "subscription.payment_failed";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        subscription: components["schemas"]["Subscription"];
                        invoice?: components["schemas"]["SubscriptionInvoice"];
                        plan?: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookSubscriptionPaymentMethodRequired: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "subscription.payment_method_required";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "subscription.payment_method_required";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        subscription: components["schemas"]["Subscription"];
                        invoice?: components["schemas"]["SubscriptionInvoice"];
                        plan?: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    webhookSubscriptionUnauthorizedReported: {
        parameters: {
            query?: never;
            header: {
                /** @description `t=<unix>,v1=<hex>`: v1 = HMAC-SHA256(secreto `whsec_…`, `<t>.<cuerpo crudo>`). */
                "Winora-Signature": string;
                /** @description El tipo de evento, igual a `type` en el cuerpo. */
                "Winora-Event": "subscription.unauthorized_reported";
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * Format: uuid
                     * @description Id de la entrega.
                     */
                    id: string;
                    /** @constant */
                    type: "subscription.unauthorized_reported";
                    /** Format: date-time */
                    createdAt: string;
                    data: {
                        subscription: components["schemas"]["Subscription"];
                        invoice?: components["schemas"]["SubscriptionInvoice"];
                        plan?: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
        };
        responses: {
            /** @description Recibido. Cualquier otro código se reintenta. */
            "2XX": {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
