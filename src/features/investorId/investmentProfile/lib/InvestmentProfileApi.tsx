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

export interface AccountAuthenticationApiResponse {
  user_id: number;
  activation_status: "active" | "suspended" | "frozen" | "inactive" | string;
  account_created: string;
  last_login: string;
  last_updated: string;
}

export const ACCOUNT_AUTHENTICATION = async (
  userId: number,
): Promise<AccountAuthenticationApiResponse | null> => {
  try {
    const response = await new ApiClient("broker").get(
      `/admin/investment-profiles/${userId}/account-authentication`,
    );

    const data = response?.data || response;

    if (data) return data;

    return null;
  } catch (error) {
    console.error("An error occurred in ACCOUNT_AUTHENTICATION:", error);
    return null;
  }
};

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

export interface PortfolioHoldingsApiResponse {
  limit: number;
  page: number;
  securities: Array<{
    security_id: number;
    security_name: string;
    symbol: string;
    ieo_price: number;
  }>;
  stats: {
    totalValue: number;
    activeInvestments: number;
  };
  total: number;
}

export const PORTFOLIO = async (
  userId: number,
  page: number = 1,
  limit: number = 10,
): Promise<PortfolioHoldingsApiResponse | null> => {
  try {
    const response = await new ApiClient("broker").get(
      `/admin/portfolio/${userId}?page=${page}&limit=${limit}`,
    );

    const data = response?.data || response;
    if (data) return data;
    return null;
  } catch (error) {
    console.error("An error occurred fetching portfolio:", error);
    return null;
  }
};