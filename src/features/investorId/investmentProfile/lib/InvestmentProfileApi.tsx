import ApiClient from "@/exchange/client";
import { InvestmentProfileResponse } from "./investmentProfile.types";

export const INVESTOR_PROFILE = async (memberId: number): Promise<InvestmentProfileResponse> => {
  try {
    const response = await new ApiClient("broker").get(
      `/admin/investment-profiles/${memberId}`,
    );

    const data = response?.data || response

    if (data) return data

    return null
  } catch (error) {
    console.error('An error occurred: ', error)
    return null
  }
}