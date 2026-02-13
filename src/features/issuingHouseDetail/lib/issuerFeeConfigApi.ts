/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type {
  IssuerFeeConfig,
  IssuerFeeConfigQueryParams,
  IssuerFeeConfigListResponse,
} from "./issuerFeeConfig.types";

/**
 * Fetch all issuer fee configurations
 */
export const LIST_ISSUER_FEE_CONFIGS = async (
  params?: IssuerFeeConfigQueryParams,
): Promise<IssuerFeeConfig[] | null> => {
  try {
    const limit = params?.limit || 100;
    const page = params?.page || 1;
    const url = `/admin/company/issuer-fee-configs?page=${page}&limit=${limit}${params?.status ? `&status=${params.status}` : ""}`;

    console.log("🔍 LIST_ISSUER_FEE_CONFIGS - Requesting URL:", url);

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 LIST_ISSUER_FEE_CONFIGS - API Response:", res);

    // API returns wrapped in data object
    const response = res as IssuerFeeConfigListResponse;
    return Array.isArray(response?.data) ? response.data : [];
  } catch (error: any) {
    console.error(
      "❌ LIST_ISSUER_FEE_CONFIGS - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};
