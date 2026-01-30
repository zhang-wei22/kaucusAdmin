import ApiClient from "@/exchange/client";
import type {
    CompanyService,
    SuspendCompanyServicePayload,
} from "./companyServices.types";

// Get all company services
export const GET_ALL_COMPANY_SERVICES = async (): Promise<
    CompanyService[] | null
> => {
    try {
        const { data } = await new ApiClient("broker").get(
            "/admin/company-services"
        );
        return Array.isArray(data) ? data : [];
    } catch (error: any) {
        console.error(
            "Failed to fetch company services:",
            error.response?.data || error.message
        );
        return null;
    }
};

// Suspend company service
export const SUSPEND_COMPANY_SERVICE = async (
    payload: SuspendCompanyServicePayload
): Promise<CompanyService> => {
    try {
        const { data } = await new ApiClient("broker").post(
            "/admin/company-services/suspend",
            payload
        );
        return data;
    } catch (error: any) {
        console.error(
            "Failed to suspend company service:",
            error.response?.data || error.message
        );
        throw error;
    }
};
