import React from "react";
import { Shimmer } from "@/components/ui/shimmer";

export const TransactionHistoryLoading: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-lg bg-muted/50 border border-border"
          >
            <div className="space-y-3">
              <Shimmer className="h-4 w-32" />
              <Shimmer className="h-6 w-16" />
            </div>
          </div>
        ))}
      </div>
      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Shimmer key={idx} className="h-8 w-24" />
        ))}
      </div>
      {/* Transactions */}
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-lg border border-border"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <Shimmer className="w-10 h-10 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Shimmer className="h-4 w-48" />
                  <Shimmer className="h-3 w-32" />
                  <Shimmer className="h-3 w-24" />
                </div>
              </div>
              <div className="text-right space-y-2">
                <Shimmer className="h-5 w-20" />
                <Shimmer className="h-3 w-16" />
                <Shimmer className="h-6 w-16 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};