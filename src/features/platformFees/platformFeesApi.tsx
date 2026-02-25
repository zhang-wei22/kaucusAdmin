/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import {
  PlatformFeesQueryParams,
  PlatformFeesResponse,
  PlatformStatsResponse,
  FilterOptions,
} from "./platformFees.types";

export const GET_PLATFORM_STATS =
  async (): Promise<PlatformStatsResponse | null> => {
    try {
      const url = `/admin/financials/platform-fees`;

      const { data: res } = await new ApiClient("broker").get(url);
      const response = res as PlatformStatsResponse;
      console.log(response);
      return response;
    } catch (error: any) {
      console.error(
        "❌ PLATFORM FEES - Failed:",
        error.response?.data || error.message || error,
      );
      return null;
    }
  };

export const GET_PLATFORM_FEES = async (
  params?: PlatformFeesQueryParams,
): Promise<PlatformFeesResponse | null> => {
  try {
    const limit = params?.limit || 100;
    const page = params?.page || 1;
    let url = `/admin/financials/fees?page=${page}&limit=${limit}`;

    if (params?.status) url += `&status=${params.status}`;
    if (params?.entity_type) url += `&entity_type=${params.entity_type}`;
    if (params?.fee_type) url += `&fee_type=${params.fee_type}`;
    if (params?.currency) url += `&currency=${params.currency}`;
    if (params?.entity_id) url += `&entity_id=${params.entity_id}`;
    if (params?.from_date) url += `&from_date=${params.from_date}`;
    if (params?.to_date) url += `&to_date=${params.to_date}`;

    const { data: res } = await new ApiClient("broker").get(url);
    const response = res as PlatformFeesResponse;
    console.log(response);
    return response;
  } catch (error: any) {
    console.error(
      "❌ PLATFORM FEES - Failed:",
      error.response?.data || error.message || error,
    );
    return null;
  }
};

export const GET_FILTER_OPTIONS = async (
  entityType?: string,
): Promise<FilterOptions | null> => {
  try {
    let url = `/admin/financials/fees`;
    if (entityType) {
      url += `?entity_type=${entityType}`;
    }

    const { data: res } = await new ApiClient("broker").get(url);

    // Extract unique filter options from the response
    const filterOptions: FilterOptions = {
      entity_types: ["broker", "dealer", "issuing_house", "market_maker"],
      fee_types: [],
      statuses: [
        "generated",
        "pending",
        "overdue",
        "paid",
        "settled",
        "archived",
      ],
      currencies: [],
      entity_ids: [],
    };

    // Process response to extract unique values
    if (res.fees && Array.isArray(res.fees)) {
      const feeTypes = new Set<string>();
      const currencies = new Set<string>();
      const entityIds = new Set<string>();

      res.fees.forEach((fee: any) => {
        if (fee.fee_type) feeTypes.add(fee.fee_type);
        if (fee.currency) currencies.add(fee.currency);
        if (fee.entity_id) entityIds.add(fee.entity_id);
      });

      filterOptions.fee_types = Array.from(feeTypes).sort();
      filterOptions.currencies = Array.from(currencies).sort();
      filterOptions.entity_ids = Array.from(entityIds).sort();
    }

    console.log("✅ FILTER OPTIONS - Fetched:", filterOptions);
    return filterOptions;
  } catch (error: any) {
    console.error(
      "❌ FILTER OPTIONS - Failed:",
      error.response?.data || error.message || error,
    );
    // Return default options on error
    return {
      entity_types: ["broker", "dealer", "issuing_house", "market_maker"],
      fee_types: [
        "trading_fee",
        "listing_fee",
        "settlement_fee",
        "subscription_fee",
        "membership_fee",
        "ipo_fee",
        "connectivity_fee",
        "infrastructure_fee",
        "market_data_fee",
        "regulatory_fee",
        "annual_license_fee",
      ],
      statuses: [
        "generated",
        "pending",
        "overdue",
        "paid",
        "settled",
        "archived",
      ],
      currencies: ["USD", "EUR", "GBP", "NGN", "XOF"],
      entity_ids: [],
    };
  }
};
