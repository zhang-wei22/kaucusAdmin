/* eslint-disable @typescript-eslint/no-unused-vars */
import ApiClient from "@/exchange/client";
import {
  InvestorListResponse,
  OrderBookResponse,
  SecondaryMarketResponse,
  SecurityDetailResponse,
} from "./secondaryMarket.types";

export const SECONDARY_MARKET = async (
  params?: SecondaryMarketResponse,
): Promise<SecondaryMarketResponse[]> => {
  try {
    const page = params?.page || 1;
    const limit = params?.limit || 20;

    const response = await new ApiClient("broker").get(
      `/admin/securities/secondary-market?page=${page}&limit=${limit}`,
    );

    return Array.isArray(response) ? response : response.data || [];
  } catch (error) {
    return [];
  }
};

export const GET_SECURITY_DETAIL = async (
  securityId: number,
): Promise<SecurityDetailResponse | null> => {
  try {
    const response = await new ApiClient("broker").get(
      `/admin/securities/secondary-market/${securityId}`,
    );

    // Handle both direct response and wrapped response
    const data = response?.data || response;

    if (data && data.market_data && data.security && data.chart_data) {
      return data;
    }

    return null;
  } catch (error) {
    console.error("Error fetching security detail:", error);
    return null;
  }
};

export const GET_DEPTH = async (securityCode: string): Promise<OrderBookResponse | null> => {
  try {
    const response = await new ApiClient("finex").get(
      `/public/markets/${securityCode}/depth`,
    );

    const data = response?.data || response

    if (data) return data
  } catch (error) {
    return null
  }
} 

export const GET_INVESTORS = async (securityId: number, params: InvestorListResponse): Promise<InvestorListResponse | null> => {
  try {
    const page = params.page || 1
    const limit = params.limit || 20
    const response = await new ApiClient("broker").get(
      `/admin/securities/${securityId}/investors?page=${page}&limit=${limit}`,
    );
    
    const data  = response.data || response

    if (data) return data

  } catch (error) {
    console.error("Error fetching investors", error)
    return null
  }
}