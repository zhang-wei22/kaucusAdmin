import React from "react";
import { Shimmer } from "@/components/ui/shimmer";

export const FinancialInformationLoading: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="space-y-2">
              <Shimmer className="h-4 w-28" />
              <Shimmer className="h-8 w-24" />
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div key={idx} className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="space-y-3">
              <Shimmer className="h-3 w-32" />
              <Shimmer className="h-6 w-32" />
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
        <Shimmer className="h-4 w-44" />
        <Shimmer className="h-6 w-full" />
      </div>
    </div>
  );
};
