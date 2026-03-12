import ApiClient from "@/exchange/client";
import {
  PrimaryMarketResponse,
  SecurityDetailResponse,
} from "./primaryMarket.types";

export const PRIMARY_MARKET = async (
  params: PrimaryMarketResponse,
): Promise<PrimaryMarketResponse[]> => {
  try {
    const page = params?.page || 1;
    const limit = params?.limit || 20;

    const response = await new ApiClient("broker").get(
      `/admin/market/primary-market?page=${page}&limit=${limit}`,
    );

    return Array.isArray(response) ? response : response.data || [];
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const GET_PRIMARY_SECURITY_DETAIL = async (
  securityId: number,
): Promise<SecurityDetailResponse | null> => {
  try {
    const response = await new ApiClient("broker").get(
      `/admin/market/primary-market/${securityId}`,
    );

    const data = response?.data || response;

    if (data && data.market_data && data.security && data.chart_data) {
      return data;
    }

    return null;
  } catch (error) {
    console.error("Error fetching security detail:", error);
    return null
  }
};
