import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LIST_ASSET_REGISTRY_BONDS } from "../lib/assetRegistryApi";
import type {
  AssetRegistryItem,
  AssetRegistryListResponse,
} from "../lib/assetRegistry.types";

interface UseAssetRegistryResult {
  items: AssetRegistryItem[];
  isLoading: boolean;
  error: string | null;
  page: number;
  limit: number;
  total: number | null;
  totalPages: number;
  fetchPage: (nextPage?: number, nextLimit?: number) => Promise<void>;
  nextPage: () => Promise<void>;
  prevPage: () => Promise<void>;
}

const parseResponse = (
  response: AssetRegistryListResponse,
  fallbackPage: number,
  fallbackLimit: number,
) => {
  const data = Array.isArray(response?.data) ? response.data : [];

  const page =
    typeof response?.page === "number" && response.page > 0
      ? response.page
      : fallbackPage;

  const limit =
    typeof response?.limit === "number" && response.limit > 0
      ? response.limit
      : fallbackLimit;

  const total =
    typeof response?.total === "number" && response.total >= 0
      ? response.total
      : null;

  return { data, page, limit, total };
};

export const useAssetRegistry = (): UseAssetRegistryResult => {
  const [items, setItems] = useState<AssetRegistryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState<number | null>(null);
  const pageRef = useRef(1);
  const limitRef = useRef(20);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  useEffect(() => {
    limitRef.current = limit;
  }, [limit]);

  const totalPages = useMemo(() => {
    if (total === null || limit <= 0) {
      return 1;
    }

    return Math.max(1, Math.ceil(total / limit));
  }, [limit, total]);

  const fetchPage = useCallback(
    async (
      nextPage: number = pageRef.current,
      nextLimit: number = limitRef.current,
    ) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await LIST_ASSET_REGISTRY_BONDS(nextPage, nextLimit);
        const parsed = parseResponse(response, nextPage, nextLimit);

        setItems(parsed.data);
        setPage(parsed.page);
        setLimit(parsed.limit);
        setTotal(parsed.total);
      } catch (fetchError: any) {
        setError(
          fetchError?.response?.data?.message ||
            fetchError?.message ||
            "Failed to fetch asset registry data",
        );
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const nextPage = useCallback(async () => {
    if (page >= totalPages) {
      return;
    }

    await fetchPage(page + 1, limit);
  }, [fetchPage, limit, page, totalPages]);

  const prevPage = useCallback(async () => {
    if (page <= 1) {
      return;
    }

    await fetchPage(page - 1, limit);
  }, [fetchPage, limit, page]);

  useEffect(() => {
    void fetchPage(1, 20);
  }, [fetchPage]);

  return {
    items,
    isLoading,
    error,
    page,
    limit,
    total,
    totalPages,
    fetchPage,
    nextPage,
    prevPage,
  };
};
