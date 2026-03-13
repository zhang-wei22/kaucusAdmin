import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TransactionHistory } from "../types";
import { ArrowUpRight, ArrowDownLeft, History } from "lucide-react";

interface TransactionHistorySectionProps {
  transactions: TransactionHistory;
}

export const TransactionHistorySection: React.FC<
  TransactionHistorySectionProps
> = ({ transactions }) => {
  const [activeTab, setActiveTab] = useState<"all" | "buy" | "sell">("all");

  const allTransactions = [
    ...transactions.buyOrders,
    ...transactions.sellOrders,
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filteredTransactions =
    activeTab === "all"
      ? allTransactions
      : allTransactions.filter((t) => {
          if (activeTab === "buy") return t.type === "buy";
          if (activeTab === "sell") return t.type === "sell";
          return false;
        });

  return (
    <Card className="border-l-4 border-l-cyan-500">
      <CardHeader className="pb-3">
        <CardTitle>Transaction History</CardTitle>
        <CardDescription>Trade execution and order details</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Total Transactions
            </p>
            <p className="text-2xl font-bold text-foreground">
              {transactions.totalTransactions}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Buy Orders
            </p>
            <p className="text-2xl font-bold text-green-500">
              {transactions.buyOrders.length}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Sell Orders
            </p>
            <p className="text-2xl font-bold text-red-500">
              {transactions.sellOrders.length}
            </p>
          </div>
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

        {/* Transactions List */}
        <div className="space-y-2">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="p-4 rounded-lg border border-border hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div
                      className={`p-2 rounded-lg ${
                        transaction.type === "buy"
                          ? "bg-green-100 dark:bg-green-950"
                          : "bg-red-100 dark:bg-red-950"
                      }`}
                    >
                      {transaction.type === "buy" ? (
                        <ArrowDownLeft
                          className={`w-5 h-5 ${
                            transaction.type === "buy"
                              ? "text-green-600 dark:text-green-400"
                              : "text-red-600 dark:text-red-400"
                          }`}
                        />
                      ) : (
                        <ArrowUpRight
                          className={`w-5 h-5 ${
                            (transaction.type as "buy" | "sell") === "buy"
                              ? "text-green-600 dark:text-green-400"
                              : "text-red-600 dark:text-red-400"
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {transaction.assetName}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {transaction.quantity} units @ ₦
                        {transaction.executionPrice.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(transaction.date).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-semibold text-foreground">
                      ₦{(transaction.totalAmount / 1000000).toFixed(2)}M
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Fee: ₦{(transaction.fees / 1000).toFixed(0)}K
                    </p>
                    <div className="mt-2">
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                          transaction.status === "executed"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : transaction.status === "pending"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }`}
                      >
                        {transaction.status.charAt(0).toUpperCase() +
                          transaction.status.slice(1)}
                      </span>
                    </div>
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
        </div>
      </CardContent>
    </Card>
  );
};
