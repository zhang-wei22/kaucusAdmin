import React from "react";
import { Shimmer } from "@/components/ui/shimmer";

export const KycComplianceLoading: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-200/30 dark:bg-blue-950/20">
        <h3 className="font-semibold text-foreground mb-3">
          Identification Information
        </h3>
        <div className="space-y-3">
          <Shimmer className="h-6 w-48" />
          <Shimmer className="h-6 w-64" />
          <Shimmer className="h-6 w-40" />
        </div>
      </div>
      <div className="p-4 rounded-lg bg-purple-50/50 border border-purple-200/30 dark:bg-purple-950/20">
        <h3 className="font-semibold text-foreground mb-3">
          KYC Review Status
        </h3>
        <div className="space-y-3">
          <Shimmer className="h-6 w-32" />
          <Shimmer className="h-6 w-48" />
          <Shimmer className="h-6 w-40" />
        </div>
      </div>
    </div>
  );
};
