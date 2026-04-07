/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type { CompanyKycQueryParams } from "./companyKyc.types";

// Fetch company KYC list
export const LIST_COMPANY_KYC = async (
  params: CompanyKycQueryParams
): Promise<{ data: any[]; meta: any } | null> => {
  try {
    const { data } = await new ApiClient("broker").get(
      `/admin/company-kyc?page=${params.page}&limit=${params.limit}`
    );

    return data; // { data, meta }
  } catch (error: any) {
    console.error(
      "Failed to list company KYC:",
      error.response?.data || error.message
    );
    return null;
  }
};


// Approve company KYC
export const APPROVE_COMPANY_KYC = async (
  payload: { kyc_id: string; reason?: string }
): Promise<any> => {
  try {
    const { data } = await new ApiClient("broker").post(
      "/admin/company-kyc/approve",
      payload
    );

    return data;
  } catch (error: any) {
    console.error(
      "Failed to approve company KYC:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const UPDATE_COMPANY_KYC_DOCUMENT_STATUS = async (
  payload: {
    kyc_id: string;
    document_id: string | number;
    status: "approved" | "rejected";
  }
): Promise<any> => {
  try {
    const { data } = await new ApiClient("broker").put(
      "/admin/company-kyc/document-status",
      payload,
    );

    return data;
  } catch (error: any) {
    console.error(
      "Failed to update company KYC document status:",
      error.response?.data || error.message,
    );
    throw error;
  }
};
