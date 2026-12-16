/**
 * Cobros «en revisión»: falta confirmar el pago por seguridad. Mientras tanto
 * el cobro NO es final, diga lo que diga `status`, y puede durar días. No lo
 * vuelvas a cobrar ni crees otro con otra llave: si los dos se confirman, el
 * comprador paga doble.
 *
 * Es la misma regla del API; una prueba del repositorio de Winora las compara.
 */
import type { Transaction } from './types.js';

/** Los `detailedStatus` de un cobro en revisión. Es una lista cerrada. */
export const IN_REVIEW_DETAILED_STATUSES = [
  'AUTHORISED_TO_VALIDATE',
  'WAITING_AUTHORISATION_TO_VALIDATE',
] as const;

/** Con APPROVED, REFUNDED o VOIDED el cobro ya está asentado: no está en revisión. */
const OPEN_STATUSES: readonly string[] = [
  'PENDING',
  'DECLINED',
  'EXPIRED',
  'ABANDONED',
  'ERROR',
] satisfies Transaction['status'][];

/**
 * ¿El cobro está en revisión? Sirve con lo que devuelven `charges.retrieve` y
 * `charges.list`, con el `transaction` de `charges.create` y con el
 * `event.data.transaction` de un webhook. Un webhook trae el estado al momento
 * del envío: para decidir, consulta el cobro con `charges.retrieve`.
 *
 *   const tx = await winora.charges.retrieve(id);
 *   if (isInReview(tx)) mostrar('Tu pago está en revisión. No hace falta pagar de nuevo.');
 */
export function isInReview(charge: { status: string; detailedStatus?: string | null }): boolean {
  return (
    (IN_REVIEW_DETAILED_STATUSES as readonly string[]).includes(charge.detailedStatus ?? '') &&
    OPEN_STATUSES.includes(charge.status)
  );
}
