/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type { Deposit, ListDepositsParams } from "./deposit.types";

/**
 * List all deposits with filters
 */
export const LIST_DEPOSITS = async (
  params?: ListDepositsParams,
): Promise<Deposit[] | null> => {
  try {
    const queryParams = new URLSearchParams();

    // Add institution and trustee_id if provided (new API parameters)
    if (params?.institution)
      queryParams.append("institution", params.institution);
    if (params?.trustee_id) queryParams.append("id", params.trustee_id);

    // Add limit and page (defaults)
    const limit = params?.limit || 100;
    const page = params?.page || 1;

    queryParams.append("limit", limit.toString());
    queryParams.append("page", page.toString());

    // Add filter parameters if provided
    if (params?.state) queryParams.append("state", params.state);
    if (params?.deposit_id) queryParams.append("deposit_id", params.deposit_id);
    if (params?.txid) queryParams.append("txid", params.txid);
    if (params?.address) queryParams.append("address", params.address);
    if (params?.tid) queryParams.append("tid", params.tid);
    if (params?.email) queryParams.append("email", params.email);
    if (params?.blockchain_key)
      queryParams.append("blockchain_key", params.blockchain_key);
    if (params?.uid) queryParams.append("uid", params.uid);
    if (params?.currency) queryParams.append("currency", params.currency);
    if (params?.type) queryParams.append("type", params.type);
    if (params?.from) queryParams.append("from", params.from);
    if (params?.to) queryParams.append("to", params.to);
    if (params?.range) queryParams.append("range", params.range);
    if (params?.ordering) queryParams.append("ordering", params.ordering);
    if (params?.order_by) queryParams.append("order_by", params.order_by);

    const queryString = queryParams.toString();
    const url = `/admin/company/deposits${queryString ? `?${queryString}` : ""}`;

    console.log("🔍 LIST_DEPOSITS - Requesting URL:", url);

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 LIST_DEPOSITS - API Response:", res);

    // API returns wrapped response with data array
    if (res && Array.isArray(res.data)) {
      return res.data;
    } else if (Array.isArray(res)) {
      return res;
    }

    console.warn("❌ LIST_DEPOSITS - Unexpected response format:", res);
    return null;
  } catch (error: any) {
    console.error(
      "❌ LIST_DEPOSITS - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

/**
 * Get a single deposit by ID
 */
export const GET_DEPOSIT = async (
  depositId: string | number,
): Promise<Deposit | null> => {
  try {
    const { data: res } = await new ApiClient("trade").get(
      `/admin/deposits/${depositId}`,
    );

    console.log("🔍 GET_DEPOSIT - API Response:", res);
    return res;
  } catch (error: any) {
    console.error(
      "❌ GET_DEPOSIT - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

/**
 * Update deposit status or details
 */
export const UPDATE_DEPOSIT = async (
  depositId: string | number,
  payload: Partial<Deposit>,
): Promise<Deposit | null> => {
  try {
    const { data: res } = await new ApiClient("trade").patch(
      `/admin/deposits/${depositId}`,
      payload,
    );

    console.log("🔍 UPDATE_DEPOSIT - API Response:", res);
    return res;
  } catch (error: any) {
    console.error(
      "❌ UPDATE_DEPOSIT - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

/**
 * Approve a deposit
 */
export const APPROVE_DEPOSIT = async (
  depositId: string | number,
): Promise<Deposit | null> => {
  try {
    const { data: res } = await new ApiClient("trade").post(
      `/admin/deposits/${depositId}/approve`,
      {},
    );

    console.log("🔍 APPROVE_DEPOSIT - API Response:", res);
    return res;
  } catch (error: any) {
    console.error(
      "❌ APPROVE_DEPOSIT - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

/**
 * Reject a deposit
 */
export const REJECT_DEPOSIT = async (
  depositId: string | number,
  reason?: string,
): Promise<Deposit | null> => {
  try {
    const { data: res } = await new ApiClient("trade").post(
      `/admin/deposits/${depositId}/reject`,
      { reason: reason || "" },
    );

    console.log("🔍 REJECT_DEPOSIT - API Response:", res);
    return res;
  } catch (error: any) {
    console.error(
      "❌ REJECT_DEPOSIT - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};
