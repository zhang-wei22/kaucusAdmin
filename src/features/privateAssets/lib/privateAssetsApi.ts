import ApiClient from "@/exchange/client";
import type { PrivateAssetsListResponse } from "./privateAssets.types";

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
