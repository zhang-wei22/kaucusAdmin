/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import {
  PlatformFeesQueryParams,
  PlatformFeesResponse,
  PlatformStatsResponse,
} from "./platformFees.types";

export const GET_PLATFORM_STATS =
  async (): Promise<PlatformStatsResponse | null> => {
    try {
      const url = `/admin/financials/platform-fees`;

      const { data: res } = await new ApiClient("broker").get(url);
      const response = res as PlatformStatsResponse;
      console.log(response);
      return response;
    } catch (error: any) {
      console.error(
        "❌ PLATFORM FEES - Failed:",
        error.response?.data || error.message || error,
      );
      return null;
    }
  };

export const GET_PLATFORM_FEES = async (
  params?: PlatformFeesQueryParams,
): Promise<PlatformFeesResponse | null> => {
  try {
    const limit = params?.limit || 100
    const page = params?.page || 1
    const url = `/admin/financials/fees?page=${page}&limit=${limit}&${params?.status ? `&status=${params.status}` : ""}`;

    const { data: res } = await new ApiClient("broker").get(url);
    const response = res as PlatformFeesResponse;
    console.log(response);
    return response;
  } catch (error: any) {
    console.error(
      "❌ PLATFORM FEES - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};
