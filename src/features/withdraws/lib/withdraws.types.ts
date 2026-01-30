/**
 * Withdraw Types
 */

export interface Withdraw {
  id: number;
  tid: string;
  currency: string;
  type: "fiat" | "coin";
  blockchain_key: string;
  amount: string;
  fee: string;
  blockchain_txid: string | null;
  rid: string;
  state:
    | "submitted"
    | "pending"
    | "processing"
    | "completed"
    | "failed"
    | "cancelled";
  note: string | null;
  transfer_type: string | null;
  created_at: string;
  updated_at: string;
  done_at: string | null;
  member: number;
  uid: string;
  email: string;
}

export interface ListWithdrawsParams {
  limit?: number;
  page?: number;
  state?: string;
  blockchain_key?: string;
  id?: string;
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
