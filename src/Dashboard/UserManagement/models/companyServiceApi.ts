import ApiClient from "@/exchange/client";
import type {
    EnableCompanyServicePayload,
    CompanyService,
} from "../../../Dashboard/UserManagement/models/AllUserDetails.types";

// Enable company service
export const ENABLE_COMPANY_SERVICE = async (
    payload: EnableCompanyServicePayload
): Promise<CompanyService> => {
    try {
        const { data } = await new ApiClient("broker").post(
            "/admin/company-services/reactivate",
            payload
        );
        return data;
    } catch (error: any) {
        console.error(
            "Failed to enable company service:",
            error.response?.data || error.message
        );
        throw error;
    }
};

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
