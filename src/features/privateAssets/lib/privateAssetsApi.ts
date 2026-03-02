import ApiClient from "@/exchange/client";
import type {
    PrivateAssetDetailsResponse,
    PrivateAssetsListResponse,
} from "./privateAssets.types";

export const LIST_PRIVATE_ASSETS = async (
    page: number = 1,
    limit: number = 20,
): Promise<PrivateAssetsListResponse> => {
    const payload = { page, limit };
    console.log("[PrivateAssets] Request payload:", payload);

    const { data } = await new ApiClient("broker").get(
        "/admin/assets-listings/private-securities",
        payload,
    );

    console.log("[PrivateAssets] Response body:", data);

    return data as PrivateAssetsListResponse;
};

export const GET_PRIVATE_ASSET_BY_SECURITY_ID = async (
    securityId: number,
): Promise<PrivateAssetDetailsResponse> => {
    const payload = { securityId };
    console.log("[PrivateAssets][Detail] Request payload:", payload);

    const { data } = await new ApiClient("broker").get(
        `/admin/assets-listings/private-securities/${securityId}`,
    );

    console.log("[PrivateAssets][Detail] Response body:", data);

    return data as PrivateAssetDetailsResponse;
};
