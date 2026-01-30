/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type { Withdraw, ListWithdrawsParams } from "./withdraws.types";

/**
 * List all withdraws with filters
 */
export const LIST_WITHDRAWS = async (
  params?: ListWithdrawsParams,
): Promise<Withdraw[] | null> => {
  try {
    const queryParams = new URLSearchParams();

    const limit = params?.limit || 100;
    const page = params?.page || 1;

    queryParams.append("limit", limit.toString());
    queryParams.append("page", page.toString());

    // Add filter parameters if provided
    if (params?.state) queryParams.append("state", params.state);
    if (params?.blockchain_key)
      queryParams.append("blockchain_key", params.blockchain_key);
    if (params?.id) queryParams.append("id", params.id);
    if (params?.txid) queryParams.append("txid", params.txid);
    if (params?.tid) queryParams.append("tid", params.tid);
    if (params?.confirmations)
      queryParams.append("confirmations", params.confirmations);
    if (params?.rid) queryParams.append("rid", params.rid);
    if (params?.wallet_type)
      queryParams.append("wallet_type", params.wallet_type);
    if (params?.uid) queryParams.append("uid", params.uid);
    if (params?.currency) queryParams.append("currency", params.currency);
    if (params?.type) queryParams.append("type", params.type);
    if (params?.email) queryParams.append("email", params.email);
    if (params?.from) queryParams.append("from", params.from);
    if (params?.to) queryParams.append("to", params.to);
    if (params?.range) queryParams.append("range", params.range);
    if (params?.ordering) queryParams.append("ordering", params.ordering);
    if (params?.order_by) queryParams.append("order_by", params.order_by);

    const queryString = queryParams.toString();
    const url = `/admin/withdraws${queryString ? `?${queryString}` : ""}`;

    console.log("🔍 LIST_WITHDRAWS - Requesting URL:", url);

    const { data: res } = await new ApiClient("trade").get(url);

    console.log("🔍 LIST_WITHDRAWS - API Response:", res);

    if (Array.isArray(res)) {
      return res;
    } else if (res && Array.isArray(res.data)) {
      return res.data;
    }

    console.warn("❌ LIST_WITHDRAWS - Unexpected response format:", res);
    return null;
  } catch (error: any) {
    console.error(
      "❌ LIST_WITHDRAWS - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

/**
 * Get single withdraw
 */
export const GET_WITHDRAW = async (
  withdrawId: string | number,
): Promise<Withdraw | null> => {
  try {
    const { data: res } = await new ApiClient("trade").get(
      `/admin/withdraws/${withdrawId}`,
    );

    console.log("🔍 GET_WITHDRAW - API Response:", res);
    return res;
  } catch (error: any) {
    console.error(
      "❌ GET_WITHDRAW - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};
