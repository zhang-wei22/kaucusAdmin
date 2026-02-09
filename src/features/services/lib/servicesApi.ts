/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type {
  Service,
  CreateServicePayload,
  UpdateServicePayload,
} from "./services.types";

// List all services
export const LIST_SERVICES = async (): Promise<any | null> => {
  try {
    const { data: res } = await new ApiClient("broker").get("/services");
    console.log("------------res----------", res);
    return res;
  } catch (error: any) {
    console.error(
      "Failed to list services:",
      error.response?.data || error.message || error
    );
    return null;
  }
};

// Get a single service by ID
export const getService = async (id: string): Promise<Service> => {
  try {
    const { data } = await new ApiClient("broker").get(`/service-plans/${id}`);
    return data;
  } catch (error: any) {
    console.error(
      "Failed to get service:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Create a new Service
export const createService = async (
  payload: CreateServicePayload
): Promise<Service> => {
  try {
    const { data } = await new ApiClient("broker").post(
      "/admin/services/update",
      payload
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to create service:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Update an existing Service
export const updateService = async (payload: UpdateServicePayload) => {
  try {
    const { data } = await new ApiClient("broker").post(
      "/admin/services/update",
      payload
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to update service:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ────────────── New: Service Plan APIs ──────────────

// Create a new Service Plan
export const CREATE_SERVICE_PLAN = async (payload: {
  service_id: string;
  plan_name: string;
  fee_amount: number;
  currency: string;
  billing_cycle: string;
}) => {
  try {
    const { data } = await new ApiClient("broker").post(
      "/admin/service-plans",
      payload
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to create service plan:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Update an existing Service Plan
export const UPDATE_SERVICE_PLAN = async (payload: {
  plan_id: string;
  status: string;
}) => {
  try {
    const { data } = await new ApiClient("broker").patch(
      `/admin/service-plans/${payload.plan_id}`,
      payload
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to update service plan:",
      error.response?.data || error.message
    );
    throw error;
  }
};
