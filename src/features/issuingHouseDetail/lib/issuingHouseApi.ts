/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type {
  IssuingHouse,
  IssuingHouseQueryParams,
  IssuingHouseApiResponse,
  IssuingHouseListResponse,
  IssuingHouseOfferAPI,
} from "./issuingHouse.types";
import type { ApiParticipant } from "@/types/ApiParticipant";

/**
 * Fetch all issuing houses
 */
export const LIST_ISSUING_HOUSES = async (
  params?: IssuingHouseQueryParams
): Promise<ApiParticipant[] | null> => {
  try {
    const limit = params?.limit || 100;
    const page = params?.page || 1;
    const url = `/admin/company/issuing-houses?page=${page}&limit=${limit}${params?.status ? `&status=${params.status}` : ""}`;

    console.log("🔍 LIST_ISSUING_HOUSES - Requesting URL:", url);

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 LIST_ISSUING_HOUSES - API Response:", res);

    // API returns wrapped in data object
    const response = res as IssuingHouseListResponse;
    return response.data as unknown as ApiParticipant[];
    // return Array.isArray(response?.data) ? response.data : [];
  } catch (error: any) {
    console.error(
      "❌ LIST_ISSUING_HOUSES - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

/**
 * Fetch a single issuing house by ID
 */
export const GET_ISSUING_HOUSE = async (
  id: string
): Promise<IssuingHouse | null> => {
  try {
    const url = `/admin/company/issuing-houses/${id}`;

    console.log("🔍 GET_ISSUING_HOUSE - Requesting URL:", url);

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 GET_ISSUING_HOUSE - API Response:", res);

    // Handle response wrapped in data object
    const response = res as IssuingHouseApiResponse;
    return response?.data || null;
  } catch (error: any) {
    console.error(
      " GET_ISSUING_HOUSE - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

//Get Issuing House Offers
export const GET_ISSUING_HOUSE_OFFERS = async (
  id: number
): Promise<IssuingHouseOfferAPI[] | null> => {
  try {
    // https://www.cubegroup.io/api/v2/broker/admin/company/issuing-houses/4644/securities
    const { data: res } = await new ApiClient("broker").get(`/admin/company/issuing-houses/${id}/securities`);

    console.log("🔍 GET_ISSUING_HOUSE_OFFERS - API Response:", res);

    return res?.data || null;
  } catch (error: any) {
    console.error(
      "GET_ISSUING_HOUSE_OFFERS - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};


/**
 * Update issuing house status
 */
export const UPDATE_ISSUING_HOUSE_STATUS = async (
  id: string,
  status: string
): Promise<IssuingHouse | null> => {
  try {
    const url = `/admin/company/issuing-houses/${id}/status`;

    console.log("🔍 UPDATE_ISSUING_HOUSE_STATUS - Requesting URL:", url);

    const { data: res } = await new ApiClient("broker").patch(url, { status });

    console.log("🔍 UPDATE_ISSUING_HOUSE_STATUS - API Response:", res);

    const response = res as IssuingHouseApiResponse;
    return response?.data || null;
  } catch (error: any) {
    console.error(
      "❌ UPDATE_ISSUING_HOUSE_STATUS - Failed:",
      error.response?.data || error.message || error,
    );
    throw error;
  }
};

/**
 * Approve issuing house
 */
export const APPROVE_ISSUING_HOUSE = async (
  id: string
): Promise<IssuingHouse | null> => {
  return UPDATE_ISSUING_HOUSE_STATUS(id, "approved");
};

/**
 * Reject issuing house
 */
export const REJECT_ISSUING_HOUSE = async (
  id: string
): Promise<IssuingHouse | null> => {
  return UPDATE_ISSUING_HOUSE_STATUS(id, "rejected");
};
