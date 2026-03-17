import React, { useState } from "react";
import { TransactionHistoryItem } from "@/features/investorId/investmentProfile/lib/InvestmentProfile.types";
import { ArrowUpRight, ArrowDownLeft, History, Loader } from "lucide-react";

interface TransactionHistoryAPIDataProps {
  transactions: TransactionHistoryItem[];
  totalTransactions: number;
  scrollContainerRef: React.RefObject<HTMLDivElement>;
  loadingMore: boolean;
  hasMore: boolean;
}

export const TransactionHistoryAPIData: React.FC<
  TransactionHistoryAPIDataProps
> = ({
  transactions,
  totalTransactions,
  scrollContainerRef,
  loadingMore,
  hasMore,
}) => {
  const [activeTab, setActiveTab] = useState<"all" | "buy" | "sell">("all");

  const filteredTransactions =
    activeTab === "all"
      ? transactions
      : transactions.filter((t) => {
          if (activeTab === "buy") return t.type === "buy";
          if (activeTab === "sell") return t.type === "sell";
          return false;
        });

  return (
    <div className="space-y-6 max-w-full">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-muted/50 border border-border">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Total Transactions
          </p>
          <p className="text-2xl font-bold text-foreground">
            {totalTransactions}
          </p>
        </div>
        <div className="p-4 rounded-lg bg-muted/50 border border-border">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Buy Orders
          </p>
          <p className="text-2xl font-bold text-green-500">
            {transactions.filter(t => t.type === "buy").length}
          </p>
        </div>
        <div className="p-4 rounded-lg bg-muted/50 border border-border">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Sell Orders
          </p>
          <p className="text-2xl font-bold text-red-500">
            {transactions.filter(t => t.type === "sell").length}
          </p>
        </div>
      </div>

      {/* Market selector */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        {(["all", "buy", "sell"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-medium transition-colors border-b-2 ${
              activeTab === tab
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "all"
              ? "All Transactions"
              : tab === "buy"
                ? "Buy Orders" 
                : "Sell Orders"}
          </button>
        ))}
      </div>

      {/* Transactions List - Fixed Height Container */}
      <div 
        ref={scrollContainerRef}
        className="space-y-2 overflow-y-auto max-h-[800px] border border-border rounded-lg p-4 bg-muted/20"
      >
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="p-4 rounded-lg border border-border/50 hover:border-border hover:shadow-md hover:bg-muted/40 transition-all duration-200 bg-card/50"
            >
              <div className="flex items-center justify-between gap-4">
                {/* Left Section: Icon and Transaction Details */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  {/* Icon Badge */}
                  <div
                    className={`p-3 rounded-lg flex-shrink-0 ${
                      transaction.type === "buy"
                        ? "bg-green-100 dark:bg-green-950/40"
                        : "bg-red-100 dark:bg-red-950/40"
                    }`}
                  >
                    {transaction.type === "buy" ? (
                      <ArrowDownLeft
                        className={`w-6 h-6 ${
                          transaction.type === "buy"
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      />
                    ) : (
                      <ArrowUpRight
                        className={`w-6 h-6 text-red-600 dark:text-red-400`}
                      />
                    )}
                  </div>

                  {/* Details Section */}
                  <div className="flex-1 min-w-0">
                    {/* Security Name and Symbol */}
                    <div className="flex-col items-baseline gap-2 mb-2">
                      <p className="font-semibold text-base text-foreground truncate">
                        {transaction.security_name}
                      </p>
                      <p className="text-sm text-muted-foreground flex-shrink-0">
                        {transaction.symbol}
                      </p>
                    </div>

                    {/* Quantity and Price Info */}
                    <p className="text-sm text-muted-foreground mb-1.5">
                      <span className="font-medium text-foreground">{transaction.executed_quantity.toLocaleString()}</span>
                      {" units @ "}
                      <span className="font-medium text-foreground">
                        ₦{transaction.price.toLocaleString()}
                      </span>
                    </p>

                    {/* Date */}
                    <p className="text-medium text-muted-foreground/80">
                      {new Date(transaction.created_at).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </p>
                  </div>
                </div>

                {/* Right Section: Amount and Status */}
                <div className="flex flex-col items-end justify-between gap-3 flex-shrink-0">
                  {/* Total Value */}
                  <div className="text-right">
                    <p className="text-lg font-bold text-foreground">
                      ₦{(transaction.total_value / 1000000).toFixed(2)}M
                    </p>
                    <p className="text-xs text-muted-foreground/70">
                      Fee: ₦{(transaction.fees / 1000).toFixed(0)}K
                    </p>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`inline-flex px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                      transaction.state === "completed"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
                    }`}
                  >
                    {transaction.state.charAt(0).toUpperCase() +
                      transaction.state.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))
        
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <History className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No transactions found</p>
          </div>
        )}
        {loadingMore && (
          <div className="flex justify-center items-center py-4">
            <Loader className="w-5 h-5 text-primary animate-spin mr-2" />
            <p className="text-sm text-muted-foreground">Loading more transactions...</p>
          </div>
        )}
        {!hasMore && transactions.length > 0 && (
          <div className="text-center py-4 text-muted-foreground text-sm">
            No more transactions to load
          </div>
        )}
      </div>
    </div>
  );
};