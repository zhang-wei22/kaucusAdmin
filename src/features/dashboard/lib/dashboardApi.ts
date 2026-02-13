/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import type {
  DashboardOverviewResponse,
} from "./dashboard.types";

/**
 * Fetch dashboard overview data including stats, applications, and alerts
 */
export const GET_DASHBOARD_OVERVIEW =
  async (): Promise<DashboardOverviewResponse | null> => {
    try {
      const url = "/admin/dashboard/overview";

      console.log("🔍 GET_DASHBOARD_OVERVIEW - Requesting URL:", url);

      const { data: res } = await new ApiClient("broker").get(url);

      console.log("🔍 GET_DASHBOARD_OVERVIEW - API Response:", res);

      const response = res as DashboardOverviewResponse;

      if (response) {
        console.log("✅ Dashboard overview fetched successfully:", response);
        return response;
      }

      console.warn("⚠️ GET_DASHBOARD_OVERVIEW - No data in response");
      return null;
    } catch (error: any) {
      console.error(
        "❌ GET_DASHBOARD_OVERVIEW - Failed:",
        error.response?.data || error.message || error,
      );
      return null;
    }
  };
