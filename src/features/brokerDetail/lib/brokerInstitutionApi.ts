// import { ApiParticipant } from './brokerInstitution.types';
/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type {
  BrokerInstitution,
  BrokerInstitutionQueryParams,
  BrokerInstitutionApiResponse,
  BrokerInstitutionListResponse,
} from "./brokerInstitution.types";
import type { ApiParticipant } from "@/types/ApiParticipant";

/**
 * Fetch all broker institutions
 */


export const LIST_BROKER_INSTITUTIONS = async (
  params?: BrokerInstitutionQueryParams,
): Promise<ApiParticipant[] | null> => {
  try {
    const limit = params?.limit || 100;
    const page = params?.page || 1;
    const url = `/admin/company/institutions?page=${page}&limit=${limit}${params?.status ? `&status=${params.status}` : ""}`;

    console.log("🔍 LIST_BROKER_INSTITUTIONS - Requesting URL:", url);

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 LIST_BROKER_INSTITUTIONS - API Response:", res);

    // API returns wrapped in data object
    const response = res as BrokerInstitutionListResponse;
    return response.data as unknown as ApiParticipant[];
    // return Array.isArray(response?.data) ? response.data : [];
  } catch (error: any) {
    console.error(
      "❌ LIST_BROKER_INSTITUTIONS - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

/**
 * Fetch a single broker institution by ID
 */
export const GET_BROKER_INSTITUTION = async (
  id: string
): Promise<ApiParticipant | null> => {
  try {
    const url = `/admin/company/institutions/${id}`;

    console.log("🔍 GET_BROKER_INSTITUTION - Requesting URL:", url);

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 GET_BROKER_INSTITUTION - API Response:", res);

    // Handle response wrapped in data object
    const response = res as BrokerInstitutionApiResponse;
    return response?.data as unknown as ApiParticipant || null;
  } catch (error: any) {
    console.error(
      "❌ GET_BROKER_INSTITUTION - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

/**
 * Update broker institution status
 */
export const UPDATE_BROKER_INSTITUTION_STATUS = async (
  id: string,
  status: string
): Promise<ApiParticipant | null> => {
  try {
    const url = `/admin/company/institutions/${id}/status`;

    console.log("🔍 UPDATE_BROKER_INSTITUTION_STATUS - Requesting URL:", url);

    const { data: res } = await new ApiClient("broker").patch(url, { status });

    console.log("🔍 UPDATE_BROKER_INSTITUTION_STATUS - API Response:", res);

    const response = res as BrokerInstitutionApiResponse;
    return response?.data as unknown as ApiParticipant || null;
  } catch (error: any) {
    console.error(
      "❌ UPDATE_BROKER_INSTITUTION_STATUS - Failed:",
      error.response?.data || error.message || error,
    );
    throw error;
  }
};

/**
 * Approve broker institution
 */
export const APPROVE_BROKER_INSTITUTION = async (
  id: string
): Promise<ApiParticipant | null> => {
  return UPDATE_BROKER_INSTITUTION_STATUS(id, "approved");
};

/**
 * Reject broker institution
 */
export const REJECT_BROKER_INSTITUTION = async (
  id: string
): Promise<ApiParticipant | null> => {
  return UPDATE_BROKER_INSTITUTION_STATUS(id, "rejected");
};
