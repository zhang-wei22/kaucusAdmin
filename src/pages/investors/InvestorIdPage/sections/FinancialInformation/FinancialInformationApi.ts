import ApiClient from "@/exchange/client";

export interface FinancialSummaryApiResponse {
  available_cash_value: string;
  average_investment_value: string;
  funds_on_hold: string;
  largest_investment_value: string;
  total_face_value: string;
  user_id: number;
}

export const getIssuerSummary = async (
  userId: number,
): Promise<FinancialSummaryApiResponse | null> => {
  const response = await new ApiClient("broker").get(
    `/admin/portfolio/${userId}/issuer-summary`,
  );
  if (response?.data) {
    return response.data as FinancialSummaryApiResponse;
  }
  return null;
};
