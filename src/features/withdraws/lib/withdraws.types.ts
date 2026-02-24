/**
 * Withdraw Types
 */

export interface Withdraw {
  id: number;
  member_id: number;
  currency_id: string;
  amount: string;
  fee: string;
  sum: string;
  txid: string;
  tid: string;
  rid: string;
  aasm_state: "submitted" | "pending" | "completed" | "failed" | "cancelled";
  type: "Withdraw";
  block_number: number | null;
  note: string | null;
  error: string | null;
  metadata: string | null;
  beneficiary_id: string | null;
  transfer_type: string | null;
  remote_id: string | null;
  blockchain_key: string;
  trustee: string;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ListWithdrawsParams {
  limit?: number;
  page?: number;
  institution?: string;
  trustee_id?: string;
  state?: string;
  blockchain_key?: string;
  withdraw_id?: string;
  txid?: string;
  tid?: string;
  confirmations?: string;
  rid?: string;
  wallet_type?: string;
  uid?: string;
  currency?: string;
  type?: string;
  email?: string;
  range?: string;
  from?: string;
  to?: string;
  ordering?: string;
  order_by?: string;
}

export interface ListWithdrawsResponse {
  data: Withdraw[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}
