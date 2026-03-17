import { useEffect, useState, useRef, useCallback } from "react";
import { TRANSACTION_HISTORY } from "@/features/investorId/investmentProfile/lib/InvestmentProfileApi";
import { TransactionHistoryItem } from "@/features/investorId/investmentProfile/lib/InvestmentProfile.types";

export type TransactionHistoryMarket = "all" | "private" | "secondary" | "stocks";

interface UseTransactionHistoryReturn {
  transactions: TransactionHistoryItem[];
  totalTransactions: number;
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  sectionRef: React.RefObject<HTMLDivElement>;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
  loadMore: () => void;
  hasMore: boolean;
  market: TransactionHistoryMarket;
  setMarket: React.Dispatch<React.SetStateAction<TransactionHistoryMarket>>;
}

export const useTransactionHistory = (
  userId?: number,
): UseTransactionHistoryReturn => {
  const [transactions, setTransactions] = useState<TransactionHistoryItem[]>([]);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [market, setMarket] = useState<TransactionHistoryMarket>("all");
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  const fetchPage = useCallback(
    async (page: number, append = false) => {
      if (!userId) return;

      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
        setError(null);
      }

      try {
        const data = await TRANSACTION_HISTORY(userId, market, page, 20);

        if (data && data.data) {
          setTotalTransactions(data.total);
          setCurrentPage(page);

          if (append) {
            setTransactions((prev) => {
              const next = [...prev, ...data.data];
              setHasMore(next.length < data.total);
              return next;
            });
          } else {
            setTransactions(data.data);
            setHasMore(data.data.length < data.total);
          }
        } else {
          setError("No transaction history found for this investor");
          setHasMore(false);
        }
      } catch (err) {
        console.error("Failed to load transaction history", err);
        setError("Failed to load transaction history");
      } finally {
        if (append) {
          setLoadingMore(false);
        } else {
          setLoading(false);
        }
      }
    },
    [userId, market],
  );

  // Lazy load API data when section becomes visible or market changes
  useEffect(() => {
    if (!userId) return;

    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    // Reset state on user/market change
    setTransactions([]);
    setTotalTransactions(0);
    setCurrentPage(1);
    setHasMore(true);
    setError(null);
    fetchedRef.current = false;

    let mounted = true;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting && !fetchedRef.current && mounted) {
          fetchedRef.current = true;
          await fetchPage(1, false);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(sectionElement);

    // If already in view, trigger fetch immediately
    const rect = sectionElement.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0 && !fetchedRef.current && mounted) {
      fetchedRef.current = true;
      fetchPage(1, false);
    }

    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, [userId, market, fetchPage]);

  // Handle infinite scroll
  const loadMore = useCallback(() => {
    if (!userId || loadingMore || !hasMore) return;

    const nextPage = currentPage + 1;
    fetchPage(nextPage, true);
  }, [userId, loadingMore, hasMore, currentPage, fetchPage]);

  // Handle scroll to bottom for infinite scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (
        container.scrollHeight - container.scrollTop <=
        container.clientHeight + 100
      ) {
        if (hasMore && !loadingMore) {
          loadMore();
        }
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [hasMore, loadingMore, loadMore]);

  return {
    transactions,
    totalTransactions,
    loading,
    loadingMore,
    error,
    sectionRef,
    scrollContainerRef,
    loadMore,
    hasMore,
    market,
    setMarket,
  };
};