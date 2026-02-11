/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type {
  ServicePlan,
  CreateServicePlanPayload,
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
  payload: { plan_id: string; is_active: boolean }, // <-- updated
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
// Subscribe to a service plan
export const SUBSCRIBE_TO_SERVICE = async (
  companyId: string,
  serviceId: string,
  planId: string,
): Promise<any> => {
  try {
    const payload = {
      company_id: companyId,
      service_id: serviceId,
      plan_id: planId,
    };
    console.log("🔍 SUBSCRIBE_TO_SERVICE - Payload:", payload);

    const { data } = await new ApiClient("broker").post(
      "/admin/company-services",
      payload,
    );

    console.log("✅ SUBSCRIBE_TO_SERVICE - Success:", data);
    return data;
  } catch (error: any) {
    console.error(
      "❌ SUBSCRIBE_TO_SERVICE - Failed:",
      error.response?.data || error.message,
    );
    throw error;
  }
};
