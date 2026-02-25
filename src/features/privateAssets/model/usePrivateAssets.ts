import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LIST_PRIVATE_ASSETS } from "../lib/privateAssetsApi";
import type {
    PrivateAssetItem,
    PrivateAssetsListResponse,
} from "../lib/privateAssets.types";

interface UsePrivateAssetsResult {
    items: PrivateAssetItem[];
    isLoading: boolean;
    error: string | null;
    page: number;
    limit: number;
    total: number | null;
    totalPages: number;
    nextPage: () => Promise<void>;
    prevPage: () => Promise<void>;
}

const parseResponse = (
    response: PrivateAssetsListResponse,
    fallbackPage: number,
    fallbackLimit: number,
): {
    items: PrivateAssetItem[];
    page: number;
    limit: number;
    total: number | null;
    totalPages: number;
} => {
    const items = response.data ?? [];
    const page = response.page ?? fallbackPage;
    const limit = response.limit ?? fallbackLimit;
    const total = response.total ?? null;

    const totalPages =
        total !== null && limit > 0 ? Math.ceil(total / limit) : 1;

    return {
        items,
        page,
        limit,
        total,
        totalPages,
    };
};

export const usePrivateAssets = (): UsePrivateAssetsResult => {
    const [items, setItems] = useState<PrivateAssetItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [limit] = useState(20);
    const [total, setTotal] = useState<number | null>(null);
    const [totalPages, setTotalPages] = useState(1);

    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchAssets = useCallback(
        async (nextPage: number, nextLimit: number) => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }

            abortControllerRef.current = new AbortController();

            setIsLoading(true);
            setError(null);

            try {
                const response = await LIST_PRIVATE_ASSETS(nextPage, nextLimit);
                const parsed = parseResponse(response, nextPage, nextLimit);

                setItems(parsed.items);
                setPage(parsed.page);
                setTotal(parsed.total);
                setTotalPages(parsed.totalPages);
            } catch (fetchError: any) {
                setError(
                    fetchError?.response?.data?.message ||
                    fetchError?.message ||
                    "Failed to fetch private assets data",
                );
            } finally {
                setIsLoading(false);
            }
        },
        [],
    );

    useEffect(() => {
        void fetchAssets(page, limit);

        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [fetchAssets, page, limit]);

    const nextPage = useCallback(async () => {
        if (page < totalPages && !isLoading) {
            await fetchAssets(page + 1, limit);
        }
    }, [page, totalPages, isLoading, fetchAssets, limit]);

    const prevPage = useCallback(async () => {
        if (page > 1 && !isLoading) {
            await fetchAssets(page - 1, limit);
        }
    }, [page, isLoading, fetchAssets, limit]);

    return useMemo(
        () => ({
            items,
            isLoading,
            error,
            page,
            limit,
            total,
            totalPages,
            nextPage,
            prevPage,
        }),
        [items, isLoading, error, page, limit, total, totalPages, nextPage, prevPage],
    );
};
