import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTransactionHistory } from "./TransactionHistory/hooks/useTransactionHistory";
import {
  TransactionHistoryLoading,
  TransactionHistoryError,
  TransactionHistoryNoUserId,
  TransactionHistoryAPIData,
} from "./TransactionHistory/components";

interface TransactionHistorySectionProps {
  userId?: number;
}

export const TransactionHistorySection: React.FC<
  TransactionHistorySectionProps
> = ({ userId }) => {
  const { transactions, totalTransactions, loading, error, sectionRef, scrollContainerRef, loadingMore, hasMore } =
    useTransactionHistory(userId);

  return (
    <Card ref={sectionRef} className="border-l-4 border-l-cyan-500">
      <CardHeader className="pb-3">
        <CardTitle>Transaction History</CardTitle>
        <CardDescription>Trade execution and order details</CardDescription>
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
          ) : null
        ) : (
          <TransactionHistoryNoUserId />
        )}
      </CardContent>
    </Card>
  );
};
