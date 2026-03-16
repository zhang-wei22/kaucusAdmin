import React from "react";
import { AlertCircle } from "lucide-react";

interface KycComplianceErrorProps {
  error: string;
}

export const KycComplianceError: React.FC<KycComplianceErrorProps> = ({
  error,
}) => {
  return (
    <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200/30 dark:bg-amber-950/20">
      <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
        <AlertCircle className="w-5 h-5 text-amber-600" />
        No KYC Data Available
      </h3>
      <p className="text-sm text-muted-foreground">{error}</p>
    </div>
  );
};
