/* eslint-disable @typescript-eslint/no-unused-vars */
import ApiClient from "@/exchange/client";
import { PrivateMarketResponse, SecurityDetailResponse } from "./privateMarket.types";

export const PRIVATE_MARKET = async (): Promise<PrivateMarketResponse[]> => {
  try {
    const response = await new ApiClient("broker").get(`/admin/market/private-market`)

    return Array.isArray(response) ? response : response.data || []
  } catch (error) {
    return []
  }
}

export const GET_PRIVATE_SECURITY_DETAIL = async (securityId: number): Promise<SecurityDetailResponse | null>  => {
  try {
    const response = await new ApiClient("broker").get(`/admin/market/private-market/${securityId}`)

    const data = response?.data || response

    if (data && data.market_data && data.security && data.chart_data) {
      return data
    }

    return null
  } catch (error) {
    console.error("Error fetching security detail:", error);
    return null;
  }
}