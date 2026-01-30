/**
 * Deposit Types
 * Defines all interfaces and types related to deposits
 */

export interface Deposit {
  id: number;
  tid: string;
  currency: string;
  type: "fiat" | "coin";
  blockchain_key: string;
  amount: string;
  fee: string;
  txid: string;
  state: "submitted" | "pending" | "completed" | "failed" | "cancelled";
  created_at: string;
  updated_at: string;
  completed_at: string | null;
  member: number;
  uid: string;
  email: string;
  address?: string;
  protocol?: string;
  warning?: string | null;
  from_addresses?: string[];
  confirmations?: string;
  transfer_type?: string | null;
  txout?: number;
  block_number?: number;
}

export interface ListDepositsParams {
  limit?: number;
  page?: number;
  state?: string;
  id?: string;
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
