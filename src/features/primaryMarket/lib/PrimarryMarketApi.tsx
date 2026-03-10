import ApiClient from "@/exchange/client";
import { PrimaryMarketResponse } from "./primaryMarket.types";

export const PRIMARY_MARKET = async  (params: PrimaryMarketResponse): Promise<PrimaryMarketResponse[]> => {
  try {
    const page = params?.page || 1;
    const limit = params?.limit || 20;

    const response = await new ApiClient("broker").get(`/admin/market/primary-market?page=${page}&limit=${limit}`)

    return Array.isArray(response) ? response : response.data || []
  } catch (error) {
    console.error(error)
    return null
  }
}