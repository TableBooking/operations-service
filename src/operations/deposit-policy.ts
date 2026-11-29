export interface ReservationDeposit { deposit_required?: boolean; customer_id: string; party_size: number }
export interface DepositProjection { status: string; customer_id: string; party_size: number; amount_vnd: number }

export function depositAllowsConfirmation(reservation: ReservationDeposit, deposit?: DepositProjection): boolean {
  return !reservation.deposit_required || !!deposit && deposit.status === 'PAID' && deposit.customer_id === reservation.customer_id
    && deposit.party_size === reservation.party_size && Number.isInteger(deposit.amount_vnd) && deposit.amount_vnd > 0;
}
