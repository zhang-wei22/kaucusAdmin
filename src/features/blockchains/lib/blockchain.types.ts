export interface Blockchain {
  id: number;
  key: string;
  name: string;
  client: string;
  created_at: string;
  status: "active" | "inactive" | "enabled" | "disabled";
  height?: number;
  protocol?: string;
  explorer_transaction?: string;
  explorer_address?: string;
  warning?: string;
  description?: string;
  server?: string;
  collection_gas_speed?: string;
  withdrawal_gas_speed?: string;
  min_confirmations?: number;
  min_deposit_amount?: string;
  withdraw_fee?: string;
  min_withdraw_amount?: string;
  updated_at?: string;
}

export interface BlockchainClient {
  id: number;
  name: string;
}

export interface CreateBlockchainPayload {
  key: string;
  name: string;
  client: string;
  height?: string;
  protocol?: string;
  explorer_transaction?: string;
  explorer_address?: string;
  warning?: string;
  description?: string;
  server?: string;
  collection_gas_speed?: string;
  withdrawal_gas_speed?: string;
  status?: string;
  min_confirmations?: string;
  min_deposit_amount?: string;
  withdraw_fee?: string;
  min_withdraw_amount?: string;
}

export interface UpdateBlockchainPayload {
  id: number;
  explorer_transaction?: string;
  explorer_address?: string;
  warning?: string;
  description?: string;
  server?: string;
  collection_gas_speed?: string;
  withdrawal_gas_speed?: string;
  status?: string;
  min_confirmations?: string;
  min_deposit_amount?: string;
  withdraw_fee?: string;
  min_withdraw_amount?: string;
  key?: string;
  name?: string;
  client?: string;
  protocol?: string;
  height?: string;
}

export interface ProcessBlockPayload {
  id: number;
  block_number: string;
}
