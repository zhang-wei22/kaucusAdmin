/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type {
  Blockchain,
  BlockchainClient,
  CreateBlockchainPayload,
  UpdateBlockchainPayload,
  ProcessBlockPayload,
} from "./blockchain.types";

/**
 * List all blockchains with filters
 */
export const LIST_BLOCKCHAINS = async (params?: {
  key?: string;
  client?: string;
  status?: string;
  name?: string;
  limit?: number;
  page?: number;
  ordering?: "asc" | "desc";
  order_by?: string;
}): Promise<Blockchain[]> => {
  try {
    const queryParams = new URLSearchParams();
    if (params?.key) queryParams.append("key", params.key);
    if (params?.client) queryParams.append("client", params.client);
    if (params?.status) queryParams.append("status", params.status);
    if (params?.name) queryParams.append("name", params.name);
    queryParams.append("limit", String(params?.limit || 100));
    queryParams.append("page", String(params?.page || 1));
    queryParams.append("ordering", params?.ordering || "desc");
    queryParams.append("order_by", params?.order_by || "id");

    const { data } = await new ApiClient("trade").get(
      `/admin/blockchains?${queryParams.toString()}`,
    );
    return data || [];
  } catch (error: any) {
    console.error(
      "Failed to list blockchains:",
      error.response?.data || error.message,
    );
    return [];
  }
};

/**
 * Get a single blockchain by ID
 */
export const getBlockchain = async (id: number): Promise<Blockchain> => {
  try {
    const { data } = await new ApiClient("trade").get(
      `/admin/blockchains/${id}`,
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to get blockchain:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Get latest block for a blockchain
 */
export const getLatestBlock = async (id: number): Promise<any> => {
  try {
    const { data } = await new ApiClient("trade").get(
      `/admin/blockchains/${id}/latest_block`,
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to get latest block:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Get available blockchain clients
 */
export const getBlockchainClients = async (): Promise<BlockchainClient[]> => {
  try {
    const { data } = await new ApiClient("trade").get(
      `/admin/blockchains/clients`,
    );
    return data || [];
  } catch (error: any) {
    console.error(
      "Failed to get blockchain clients:",
      error.response?.data || error.message,
    );
    return [];
  }
};

/**
 * Create a new blockchain
 */
export const createBlockchain = async (
  payload: CreateBlockchainPayload,
): Promise<Blockchain> => {
  try {
    const formData = new FormData();
    formData.append("key", payload.key);
    formData.append("name", payload.name);
    formData.append("client", payload.client);
    if (payload.height) formData.append("height", payload.height);
    if (payload.protocol) formData.append("protocol", payload.protocol);
    if (payload.explorer_transaction)
      formData.append("explorer_transaction", payload.explorer_transaction);
    if (payload.explorer_address)
      formData.append("explorer_address", payload.explorer_address);
    if (payload.warning) formData.append("warning", payload.warning);
    if (payload.description)
      formData.append("description", payload.description);
    if (payload.server) formData.append("server", payload.server);
    if (payload.collection_gas_speed)
      formData.append("collection_gas_speed", payload.collection_gas_speed);
    if (payload.withdrawal_gas_speed)
      formData.append("withdrawal_gas_speed", payload.withdrawal_gas_speed);
    formData.append("status", payload.status || "active");
    formData.append("min_confirmations", payload.min_confirmations || "6");
    formData.append("min_deposit_amount", payload.min_deposit_amount || "0.0");
    formData.append("withdraw_fee", payload.withdraw_fee || "0.0");
    formData.append(
      "min_withdraw_amount",
      payload.min_withdraw_amount || "0.0",
    );

    const { data } = await new ApiClient("trade").post(
      "/admin/blockchains/new",
      formData,
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to create blockchain:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Update an existing blockchain
 */
export const updateBlockchain = async (
  payload: UpdateBlockchainPayload,
): Promise<Blockchain> => {
  try {
    const formData = new FormData();
    formData.append("id", String(payload.id));
    if (payload.key) formData.append("key", payload.key);
    if (payload.name) formData.append("name", payload.name);
    if (payload.client) formData.append("client", payload.client);
    if (payload.protocol) formData.append("protocol", payload.protocol);
    if (payload.height) formData.append("height", payload.height);
    if (payload.explorer_transaction)
      formData.append("explorer_transaction", payload.explorer_transaction);
    if (payload.explorer_address)
      formData.append("explorer_address", payload.explorer_address);
    if (payload.warning) formData.append("warning", payload.warning);
    if (payload.description)
      formData.append("description", payload.description);
    if (payload.server) formData.append("server", payload.server);
    if (payload.collection_gas_speed)
      formData.append("collection_gas_speed", payload.collection_gas_speed);
    if (payload.withdrawal_gas_speed)
      formData.append("withdrawal_gas_speed", payload.withdrawal_gas_speed);
    if (payload.status) formData.append("status", payload.status);
    if (payload.min_confirmations)
      formData.append("min_confirmations", payload.min_confirmations);
    if (payload.min_deposit_amount)
      formData.append("min_deposit_amount", payload.min_deposit_amount);
    if (payload.withdraw_fee)
      formData.append("withdraw_fee", payload.withdraw_fee);
    if (payload.min_withdraw_amount)
      formData.append("min_withdraw_amount", payload.min_withdraw_amount);

    const { data } = await new ApiClient("trade").post(
      "/admin/blockchains/update",
      formData,
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to update blockchain:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Process a blockchain block
 */
export const processBlock = async (
  payload: ProcessBlockPayload,
): Promise<any> => {
  try {
    const formData = new FormData();
    formData.append("id", String(payload.id));
    formData.append("block_number", payload.block_number);

    const { data } = await new ApiClient("trade").post(
      "/admin/blockchains/process_block",
      formData,
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to process block:",
      error.response?.data || error.message,
    );
    throw error;
  }
};
