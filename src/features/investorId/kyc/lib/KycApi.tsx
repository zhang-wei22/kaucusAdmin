/* eslint-disable @typescript-eslint/no-unused-vars */
import ApiClient from "@/exchange/client";
import { KYCDetailResponse } from "./kyc.types";

export const INVESTOR_KYC = async (memberId: number): Promise<KYCDetailResponse> => {
  try {
    const response = await new ApiClient("broker").get(`/admin/kyc/member/${memberId}`);

    const data = response?.data || response

    if (data) return data

    return null
  } catch (error) {
    return null 
  }
}