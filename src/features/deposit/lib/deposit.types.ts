/**
 * Deposit Types
 * Defines all interfaces and types related to deposits
 */

export interface Deposit {
  id: number;
  member_id: number;
  currency_id: string;
  amount: string;
  fee: string;
  txid: string;
  tid: string;
  aasm_state: "submitted" | "pending" | "completed" | "failed" | "cancelled";
  type: "Deposit";
  txout: string | null;
  address: string;
  block_number: number | null;
  spread: string | null;
  from_addresses: string[] | null;
  transfer_type: number | null;
  error: string | null;
  blockchain_key: string;
  trustee: string;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ListDepositsParams {
  [x: string]: string;
  limit?: number;
  page?: number;
  institution?: string;
  trustee_id?: string;
  state?: string;
  deposit_id?: string;
  txid?: string;
  address?: string;
  tid?: string;
  email?: string;
  blockchain_key?: string;
  uid?: string;
  currency?: string;
  type?: string;
  range?: string;
  from?: string;
  to?: string;
  ordering?: string;
  order_by?: string;
}

export interface ListDepositsResponse {
  data: Deposit[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}
