import ApiClient from "@/exchange/client";
import { InvestmentProfileResponse, TransactionHistoryResponse } from "./InvestmentProfile.types";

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

export type TransactionHistoryMarket = "all" | "private" | "secondary" | "stocks";

export const TRANSACTION_HISTORY = async (
  userId: number,
  market: TransactionHistoryMarket = "all",
  page: number = 1,
  limit: number = 20,
): Promise<TransactionHistoryResponse> => {
  try {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });

    if (market !== "all") {
      params.set("market", market);
    }

    const response = await new ApiClient("broker").get(
      `/admin/investment-profiles/${userId}/transaction-history?${params.toString()}`,
    );

    const data = response?.data || response;

    if (data) return data;

    return null;
  } catch (error) {
    console.error("An error occurred: ", error);
    return null;
  }
};