import { useEffect, useState, useRef, useCallback } from "react";
import { TRANSACTION_HISTORY } from "@/features/investorId/investmentProfile/lib/InvestmentProfileApi";
import { TransactionHistoryItem } from "@/features/investorId/investmentProfile/lib/investmentProfile.types";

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
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  // Lazy load API data when section becomes visible
  useEffect(() => {
    if (!userId || fetchedRef.current) return;

    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    let mounted = true;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting && !fetchedRef.current && mounted) {
          fetchedRef.current = true;
          setLoading(true);
          setError(null);

          try {
            const data = await TRANSACTION_HISTORY(userId, 1, 20);

            if (mounted) {
              if (data && data.data) {
                setTransactions(data.data);
                setTotalTransactions(data.total);
                setCurrentPage(1);
                setHasMore(data.data.length < data.total);
              } else {
                setError("No transaction history found for this investor");
              }
            }
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
          } catch (err) {
            if (mounted) {
              setError("Failed to load transaction history");
            }
          } finally {
            if (mounted) {
              setLoading(false);
            }
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(sectionElement);

    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, [userId]);

  // Handle infinite scroll
  const loadMore = useCallback(() => {
    if (!userId || loadingMore || !hasMore) return;

    setLoadingMore(true);
    const nextPage = currentPage + 1;

    TRANSACTION_HISTORY(userId, nextPage, 20)
      .then((data) => {
        if (data && data.data) {
          setTransactions((prev) => [...prev, ...data.data]);
          setCurrentPage(nextPage);
          setHasMore(transactions.length + data.data.length < data.total);
        }
      })
      .catch((err) => {
        console.error("Failed to load more transactions", err);
      })
      .finally(() => {
        setLoadingMore(false);
      });
  }, [userId, loadingMore, hasMore, currentPage, transactions.length]);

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
  };
};