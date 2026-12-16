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
         * @description Crea el cobro en PENDING y devuelve `checkoutUrl`. El checkout ofrece los medios que tu comercio tiene habilitados en el modo de la llave, cruzados con `allowedMethods` si lo mandas (si no queda ninguno: 400 `payment/no-allowed-methods`). Reintentar con la misma `Idempotency-Key` un cobro en revisión de seguridad (`detailedStatus` `AUTHORISED_TO_VALIDATE` o `WAITING_AUTHORISATION_TO_VALIDATE`) responde 409 `payment/in-review`: no crees otro cobro. Con `paymentTokenId`, la tarjeta tiene que ser de tu comercio (404 `token/not-found`) y del mismo modo que la llave (409 `token/mode-mismatch`). Si el antifraude lo bloquea responde 422 `risk_blocked`; si en ese momento llegan muchos cobros a la vez con el mismo correo, 429 `risk/busy`: repite con la misma llave. Si Winora suspendió el medio que el cobro necesita (tarjeta para `paymentTokenId`/`saveCard`, o todo lo de `allowedMethods`) responde 422 `payment-method/suspended`, también si suspendió todos los medios del comercio. Escríbenos a soporte. Un cobro que pasa a EXPIRED, ABANDONED, DECLINED o ERROR todavía puede terminar en APPROVED si el pago se confirma tarde: aplica siempre el último estado.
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
        /** Listar planes del comercio */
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
        /** Listar suscripciones del comercio */
        get: operations["getSubscriptions"];
        put?: never;
        /**
         * Crear una suscripción con una tarjeta ya guardada
         * @description Crea la suscripción `active` (llega `subscription.created`); el primer periodo se cobra en la siguiente corrida del cobro automático (cada hora) y, si se aprueba, llega `subscription.charged`. Sin `paymentTokenId` no hay con qué cobrar: en esa corrida queda en mora (`past_due`) y, desde el segundo intento, llega `subscription.payment_method_required`. Errores propios: 404 `plan/not-found` y `token/not-found`; 409 `plan/inactive`, `plan/full` (sin cupos), `token/customer-mismatch` (la tarjeta es de otro correo), `token/mode-mismatch` (la tarjeta es del otro modo) y `token/reported-unauthorized`; 422 `payment-method/suspended` si Winora suspendió la tarjeta en tu comercio y mandas `paymentTokenId`.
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
        /** Detalle de suscripción */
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
         * @description Sin prorrateo: el periodo en curso queda como está y el plan nuevo se cobra desde el siguiente. Errores propios: 404 `plan/not-found`; 409 `plan/inactive`, `plan/full` (el plan nuevo no tiene cupos) y `subscription/canceled`.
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
        Error: {
            /** @constant */
            ok: false;
            error: {
                /** @description Código estable para decidir en tu código, p. ej. `payment/invalid-customer-email`. */
                code: string;
                /** @description Mensaje en español, apto para mostrar. */
                message: string;
            };
        };
    };
    responses: {
        /** @description Datos inválidos o un dato que hay que corregir (no reintentar sin cambiarlo). */
        E400: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Falta la llave de API o no es válida. */
        E401: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description La cuenta no puede operar (en revisión, suspendida o cerrada) o el módulo no está activo. */
        E403: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description No existe, o no es de tu cuenta. */
        E404: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Conflicto con el estado actual del recurso. */
        E409: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Conflicto con el estado actual, o una Idempotency-Key reutilizada con otros datos. */
        E409Idempotent: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Demasiadas peticiones (más de 60 cada 10 segundos con la misma llave, o muchos intentos con llaves inválidas desde tu IP): espera los segundos que dice Retry-After y reintenta. */
        E429: {
            headers: {
                /** @description Segundos a esperar antes de repetir la petición. */
                "Retry-After"?: number;
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Error de Winora o de la pasarela: puedes reintentar. */
        E5XXRead: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Error de Winora o de la pasarela. El intento quedó registrado como fallido: repetirlo con la misma Idempotency-Key devuelve ese fallo. Consulta el estado y, si no quedó hecho, reintenta con una llave nueva. (La misma llave sirve cuando no recibiste respuesta: red caída o timeout). */
        E5XXIdempotent: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description Error de Winora o de la pasarela. Esta operación no acepta Idempotency-Key: no reintentes a ciegas, consulta primero si se creó. */
        E5XXNotIdempotent: {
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
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Charge"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Transaction"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Refund"][];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Refund"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Debtor"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Receivable"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["ReceivablesBatchResult"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["SubscriptionPlan"][];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["SubscriptionPlan"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"][];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["SubscriptionInvoice"][];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXRead"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
                    "application/json": {
                        /** @constant */
                        ok: true;
                        data: components["schemas"]["Subscription"];
                    };
                };
            };
            400: components["responses"]["E400"];
            401: components["responses"]["E401"];
            403: components["responses"]["E403"];
            404: components["responses"]["E404"];
            409: components["responses"]["E409Idempotent"];
            429: components["responses"]["E429"];
            "5XX": components["responses"]["E5XXIdempotent"];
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
