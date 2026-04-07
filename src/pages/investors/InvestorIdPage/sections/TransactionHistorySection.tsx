import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useTransactionHistory,
  TransactionHistoryLoading,
  TransactionHistoryError,
  TransactionHistoryNoUserId,
  TransactionHistoryAPIData,
} from "./TransactionHistory";

interface TransactionHistorySectionProps {
  userId?: number;
}

export const TransactionHistorySection: React.FC<
  TransactionHistorySectionProps
> = ({ userId }) => {
  const {
    transactions,
    totalTransactions,
    loading,
    error,
    sectionRef,
    scrollContainerRef,
    loadingMore,
    hasMore,
    market,
    setMarket,
  } = useTransactionHistory(userId);

  const MARKET_OPTIONS = [
    { value: "all", label: "All" },
    { value: "private", label: "Private Market" },
    { value: "secondary", label: "Secondary Market" },
    { value: "stocks", label: "Stocks Market" },
  ];

  const [open, setOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Card ref={sectionRef} className="border-l-4 border-l-cyan-500">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <div>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>Trade execution and order details</CardDescription>
        </div>

        {/* Market Selector - Always Visible */}
        <div ref={dropdownRef} className="relative w-56">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="w-full flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm hover:border-primary hover:bg-muted/70 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <span className="text-sm font-medium">
              {MARKET_OPTIONS.find((o) => o.value === market)?.label}
            </span>
            <svg
              className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>

          {open && (
            <div className="absolute right-0 z-20 mt-1 w-56 rounded-lg border border-border bg-background shadow-lg">
              {MARKET_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setMarket(option.value as "all" | "private" | "secondary" | "stocks");
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-left text-sm text-foreground hover:bg-muted/50 ${market === option.value ? "bg-muted/50" : ""}`}
                >
                  <span>{option.label}</span>
                  {market === option.value && (
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* API Data Section */}
        {userId ? (
          loading ? (
            <TransactionHistoryLoading />
          ) : error ? (
            <TransactionHistoryError error={error} />
          ) : transactions.length > 0 ? (
            <TransactionHistoryAPIData
              transactions={transactions}
              totalTransactions={totalTransactions}
              scrollContainerRef={scrollContainerRef}
              loadingMore={loadingMore}
              hasMore={hasMore}
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-12 px-4">
              <svg className="w-16 h-16 text-muted-foreground/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-lg font-semibold text-foreground mb-1">No Transactions Found</p>
              <p className="text-sm text-muted-foreground text-center">
                There are no transactions available for the{" "}
                <span className="font-medium">
                  {MARKET_OPTIONS.find((o) => o.value === market)?.label}
                </span>
                {" "}in this period.
              </p>
            </div>
          )
        ) : (
          <TransactionHistoryNoUserId />
        )}
      </CardContent>
    </Card>
  );
};
