import ApiClient from "@/exchange/client";
import { InvestorListResponse } from "./investors.types";

export const GET_INVESTORS = async (
  securityId: number,
  params: InvestorListResponse,
): Promise<InvestorListResponse | null> => {
  try {
    const page = params.page || 1;
    const limit = params.limit || 20;
    const response = await new ApiClient("broker").get(
      `/admin/securities/${securityId}/investors?page=${page}&limit=${limit}`,
    );

    const data = response.data || response;

    if (data) return data;
  } catch (error) {
    console.error("Error fetching investors", error);
    return null;
  }
};
