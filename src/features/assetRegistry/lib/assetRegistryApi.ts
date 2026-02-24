import ApiClient from "@/exchange/client";
import type { AssetRegistryListResponse } from "./assetRegistry.types";

export const LIST_ASSET_REGISTRY_BONDS = async (
  page: number = 1,
  limit: number = 20,
): Promise<AssetRegistryListResponse> => {
  const payload = { page, limit };
  console.log("[AssetRegistry] Request payload:", payload);

  const { data } = await new ApiClient("broker").get(
    "/admin/assets-registry/bonds",
    payload,
  );

  console.log("[AssetRegistry] Response body:", data);

  return data as AssetRegistryListResponse;
};
