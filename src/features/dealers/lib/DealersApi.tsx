/* eslint-disable @typescript-eslint/no-unused-vars */
import ApiClient from "@/exchange/client";
import { DealerListResponse, DealerDetailResponse } from "./dealers.types";

export const DEALERS_LIST = async (params?: DealerListResponse): Promise<DealerListResponse[]> => {
  try {
    const page = params.page || 1;
    const limit = params.limit || 20;

    const response = await new ApiClient("broker").get(
      `/admin/company/dealers?pages=${page}&limit=${limit}&limit=${limit}`,
    )

    return Array.isArray(response) ? response : response.data || []
    
  } catch (error) {
    return []
  }
}

export const GET_DEALER_DETAIL = async (dealerId: string): Promise<DealerDetailResponse | null> => {
  try {
    const response = await new ApiClient("broker").get(
      `/admin/company/dealers/${dealerId}`,
    )
    
    console.log("Raw response from API:", response);
    console.log("response.data:", response?.data);
    
    // Axios wraps the response in .data, so response.data is the actual API response
    if (response?.data) {
      return response?.data as DealerDetailResponse;
    }
    
    return null
    
  } catch (error) {
    console.error("Failed to fetch dealer detail:", error);
    return null
  }
}
