import { useCallback, useMemo, useState } from "react";
import { GET_PRIVATE_ASSET_BY_SECURITY_ID } from "../lib/privateAssetsApi";
import type { PrivateAssetDetailsItem } from "../lib/privateAssets.types";

interface UsePrivateAssetDetailsResult {
  item: PrivateAssetDetailsItem | null;
  isLoading: boolean;
  error: string | null;
  fetchBySecurityId: (securityId: number) => Promise<void>;
  clear: () => void;
}

export const usePrivateAssetDetails = (): UsePrivateAssetDetailsResult => {
  const [item, setItem] = useState<PrivateAssetDetailsItem | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBySecurityId = useCallback(async (securityId: number) => {
    setIsLoading(true);
    setError(null);
    setItem(null);

    try {
      const response = await GET_PRIVATE_ASSET_BY_SECURITY_ID(securityId);
      setItem(response.data ?? null);
    } catch (fetchError: unknown) {
      const normalizedError = fetchError as {
        response?: { data?: { message?: string } };
        message?: string;
      };

      setError(
        normalizedError?.response?.data?.message ||
          normalizedError?.message ||
          "Failed to fetch private asset details",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setItem(null);
    setError(null);
    setIsLoading(false);
  }, []);

  return useMemo(
    () => ({
      item,
      isLoading,
      error,
      fetchBySecurityId,
      clear,
    }),
    [item, isLoading, error, fetchBySecurityId, clear],
  );
};
