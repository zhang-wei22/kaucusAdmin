import ApiClient from "@/exchange/client";
import { InvestmentProfileResponse, TransactionHistoryResponse } from "./investmentProfile.types";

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

export const TRANSACTION_HISTORY = async (userId: number, page: number = 1, limit: number = 20): Promise<TransactionHistoryResponse> => {
  try {
    const response = await new ApiClient("broker").get(
      `/admin/investment-profiles/${userId}/private-market/transaction-history?page=${page}&limit=${limit}`,
    );

    const data = response?.data || response

    if (data) return data

    return null
  } catch (error) {
    console.error('An error occurred: ', error)
    return null
  }
}