/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import { PlatformConfigResponse } from "./platformConfig.types";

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
