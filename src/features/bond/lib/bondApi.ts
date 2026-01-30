import ApiClient from "@/exchange/client";
import type {
  Bond,
  BondIssuer,
  UpdateBondIssuerStatusPayload,
  UpdateBondStatusPayload,
} from "./bond.types";

// Get all bond users (issuers)
export const LIST_BOND_ISSUERS = async (): Promise<BondIssuer[] | null> => {
  try {
    const { data } = await new ApiClient("broker").get("/admin/bonds/issuer");
    return Array.isArray(data) ? data : [];
  } catch (error: any) {
    console.error(
      "Failed to list bond issuers:",
      error.response?.data || error.message
    );
    return null;
  }
};

// Get all active bonds
export const LIST_ACTIVE_BONDS = async (): Promise<Bond[] | null> => {
  try {
    const { data } = await new ApiClient("broker").get("/admin/bonds");
    return Array.isArray(data) ? data : [];
  } catch (error: any) {
    console.error(
      "Failed to list active bonds:",
      error.response?.data || error.message
    );
    return null;
  }
};

// Update bond issuer status
export const UPDATE_BOND_ISSUER_STATUS = async (
  payload: UpdateBondIssuerStatusPayload
): Promise<BondIssuer> => {
  try {
    const { data } = await new ApiClient("broker").post(
      "/admin/bonds/issuer/update-status",
      payload
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to update bond issuer status:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Update bond status
export const UPDATE_BOND_STATUS = async (
  payload: UpdateBondStatusPayload
): Promise<Bond> => {
  try {
    const { data } = await new ApiClient("broker").post(
      "/admin/bonds/update-status",
      payload
    );
    return data;
  } catch (error: any) {
    console.error(
      "Failed to update bond status:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Create Bond Issuer
export const CREATE_BOND_ISSUER = async (payload: {
  name: string;
  issuer_type: string;
  registration_number: string;
  country: string;
}) => {
  const { data } = await new ApiClient("broker").post("/bonds/issuer", payload);
  return data;
};

// Create Bond
export const CREATE_BOND = async (payload: {
  issuer_id: string;
  symbol: string;
  name: string;
  bond_type: string;
  face_value: number;
  currency: string;
  coupon_rate: number;
  coupon_frequency: number;
  issue_date: string;
  maturity_date: string;
  total_supply: number;
}) => {
  const { data } = await new ApiClient("broker").post("/bonds", payload);
  return data;
};

