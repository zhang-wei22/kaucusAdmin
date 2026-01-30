/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
// import { type User } from "../model";
import type {
  Currency,
  CreateCurrencyPayload,
  UpdateCurrencyPayload,
} from "./currency.types";

/**
 * List all currencies
 */

// import { useUsersStore } from "@/entities/user/model/userStore";
export const LIST_CURRENCIES = async (): Promise<any | null> => {
  try {
    const { data: res } = await new ApiClient("trade").get("/admin/currencies");
    console.log("------------res----------");
    // useUsersStore.getInitialState().setUsers(res);
    return res;
  } catch (error: any) {
    console.error(
      "Login failed:",
      error.response?.data || error.message || error,
    );
    return error;
  }
};

/**
 * Get a single currency by ID
 */
export const getCurrency = async (currency_code: string): Promise<Currency> => {
  try {
    const { data } = await new ApiClient("trade").get(
      `/admin/currencies/${currency_code}`,
    );

    return data;
  } catch (error: any) {
    console.error(
      "Failed to get currency:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Create a new currency
 */
export const createCurrency = async (
  payload: CreateCurrencyPayload,
): Promise<Currency> => {
  try {
    const formData = new FormData();
    formData.append("code", payload?.code || "");
    formData.append("name", payload?.name || "");
    formData.append("symbol", payload?.symbol || "");
    formData.append("status", payload?.status || "");
    formData.append("precision", payload?.precision || "");
    formData.append("price", payload?.price || "");
    formData.append("icon_url", payload?.icon_url || "");
    if (payload?.description)
      formData.append("description", payload.description);
    if (payload?.homepage) formData.append("homepage", payload.homepage);
    formData.append("type", payload?.type);
    formData.append("position", payload?.position);
    // Only append one of base_factor or subunits - API requires at least one
    if (payload?.base_factor)
      formData.append("base_factor", payload.base_factor);
    if (payload?.subunits) formData.append("subunits", payload.subunits);

    const { data } = await new ApiClient("trade").post(
      "/admin/currencies/new",
      formData,
    );

    return data;
  } catch (error: any) {
    console.error(
      "Failed to create currency:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Update an existing currency
 */
export const updateCurrency = async (
  code: string,
  payload: UpdateCurrencyPayload,
): Promise<Currency> => {
  try {
    const formData = new FormData();
    // Code is required to identify which currency to update
    formData.append("code", code);
    formData.append("name", payload.name || "");
    formData.append("status", payload.status || "");
    formData.append("type", payload.type || "");
    formData.append("precision", payload.precision || "");
    formData.append("position", payload.position || "");
    formData.append("icon_url", payload.icon_url || "");
    formData.append("price", payload.price || "");
    if (payload.description)
      formData.append("description", payload.description);
    if (payload.homepage) formData.append("homepage", payload.homepage);

    const { data } = await new ApiClient("trade").post(
      `/admin/currencies/update`,
      formData,
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to update currency:",
      error.response?.data || error.message,
    );
    throw error;
  }
};
