/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type {
  ServicePlan,
  CreateServicePlanPayload,
  BrokerServicePlan,
  BrokerServicePlansResponse,
  PlatformConfigResponse,
} from "./servicePlans.types";

// Fetch all plans for a service
export const LIST_SERVICE_PLANS = async (
  service_id: string,
): Promise<ServicePlan[] | null> => {
  try {
    const { data } = await new ApiClient("broker").get(
      `/service-plans/${service_id}`,
    );

    return Array.isArray(data) ? data : [];
  } catch (error: any) {
    console.error(
      "Failed to list service plans:",
      error.response?.data || error.message,
    );
    return null;
  }
};

// Fetch services for a specific broker institution by institution ID
export const GET_INSTITUTION_SERVICES = async (
  institutionId: string | null | undefined,
): Promise<BrokerServicePlan[] | null> => {
  try {
    console.log(
      "🔍 GET_INSTITUTION_SERVICES - Received institutionId:",
      institutionId,
    );
    console.log(
      "🔍 GET_INSTITUTION_SERVICES - institutionId type:",
      typeof institutionId,
    );
    console.log(
      "🔍 GET_INSTITUTION_SERVICES - institutionId is null/undefined:",
      institutionId === null || institutionId === undefined,
    );

    if (!institutionId) {
      console.warn(
        "⚠️ GET_INSTITUTION_SERVICES - institutionId is missing or invalid:",
        institutionId,
      );
      return [];
    }

    const url = `/admin/company/institutions/${institutionId}/service-plans`;
    console.log("🔍 GET_INSTITUTION_SERVICES - Requesting URL:", url);
    console.log(
      "🔍 GET_INSTITUTION_SERVICES - Final institutionId being used:",
      institutionId,
    );

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 GET_INSTITUTION_SERVICES - API Response:", res);
    console.log(
      "🔍 GET_INSTITUTION_SERVICES - Response data array:",
      res?.data,
    );
    console.log(
      "🔍 GET_INSTITUTION_SERVICES - Response data length:",
      res?.data?.length,
    );

    // Handle response wrapped in data object
    const response = res as BrokerServicePlansResponse;
    return Array.isArray(response?.data) ? response.data : [];
  } catch (error: any) {
    console.error(
      "❌ GET_INSTITUTION_SERVICES - Failed:",
      error.response?.data || error.message || error,
    );
    console.error("❌ GET_INSTITUTION_SERVICES - Full error:", error);
    return null;
  }
};

// Fetch service plans for a specific broker institution by member ID (deprecated - use GET_INSTITUTION_SERVICES)
export const GET_BROKER_SERVICE_PLANS = async (
  memberId: number | null | undefined,
): Promise<BrokerServicePlan[] | null> => {
  try {
    console.log("🔍 GET_BROKER_SERVICE_PLANS - Received memberId:", memberId);
    console.log(
      "🔍 GET_BROKER_SERVICE_PLANS - memberId type:",
      typeof memberId,
    );
    console.log(
      "🔍 GET_BROKER_SERVICE_PLANS - memberId is null/undefined:",
      memberId === null || memberId === undefined,
    );

    if (!memberId) {
      console.warn(
        "⚠️ GET_BROKER_SERVICE_PLANS - memberId is missing or invalid:",
        memberId,
      );
      return [];
    }

    const url = `/admin/company/institutions/${memberId}/service-plans`;
    console.log("🔍 GET_BROKER_SERVICE_PLANS - Requesting URL:", url);
    console.log(
      "🔍 GET_BROKER_SERVICE_PLANS - Final memberId being used:",
      memberId,
    );

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 GET_BROKER_SERVICE_PLANS - API Response:", res);
    console.log(
      "🔍 GET_BROKER_SERVICE_PLANS - Response data array:",
      res?.data,
    );
    console.log(
      "🔍 GET_BROKER_SERVICE_PLANS - Response data length:",
      res?.data?.length,
    );

    // Handle response wrapped in data object
    const response = res as BrokerServicePlansResponse;
    return Array.isArray(response?.data) ? response.data : [];
  } catch (error: any) {
    console.error(
      "❌ GET_BROKER_SERVICE_PLANS - Failed:",
      error.response?.data || error.message || error,
    );
    console.error("❌ GET_BROKER_SERVICE_PLANS - Full error:", error);
    return null;
  }
};

// Create a new Service Plan
export const CREATE_SERVICE_PLAN = async (
  payload: CreateServicePlanPayload,
): Promise<ServicePlan> => {
  try {
    const { data } = await new ApiClient("broker").post(
      "/admin/service-plans",
      payload,
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to create service plan:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

// Update a Service Plan status
export const UPDATE_SERVICE_PLAN_STATUS = async (
  payload: { plan_id: string; is_active: boolean } // <-- updated
): Promise<ServicePlan> => {
  try {
    const { data } = await new ApiClient("broker").post(
      "/admin/service-plans/update",
      payload,
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to update service plan status:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

// Fetch platform configuration for a broker institution
export const GET_PLATFORM_CONFIG = async (
  brokerIdOrCompanyId: string,
): Promise<PlatformConfigResponse["data"] | null> => {
  try {
    const url = `/admin/company/institutions/${brokerIdOrCompanyId}/platform-config`;
    console.log("🔍 GET_PLATFORM_CONFIG - Requesting URL:", url);
    console.log(
      "🔍 GET_PLATFORM_CONFIG - Broker/Company ID:",
      brokerIdOrCompanyId,
    );

    const { data: res } = await new ApiClient("broker").get(url);

    console.log("🔍 GET_PLATFORM_CONFIG - API Response:", res);
    console.log(
      "🔍 GET_PLATFORM_CONFIG - Fee Configuration:",
      res?.data?.fee_configuration,
    );
    console.log(
      "🔍 GET_PLATFORM_CONFIG - Platform Configuration:",
      res?.data?.platform_configuration,
    );
    console.log(
      "🔍 GET_PLATFORM_CONFIG - Services Subscribed:",
      res?.data?.services_subscribed,
    );

    // Handle response wrapped in data object
    const response = res as PlatformConfigResponse;
    return response?.data || null;
  } catch (error: any) {
    console.error(
      "❌ GET_PLATFORM_CONFIG - Failed:",
      error.response?.data || error.message || error,
    );
    console.error("❌ GET_PLATFORM_CONFIG - Full error:", error);
    return null;
  }
};
