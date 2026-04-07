import React from "react";
import { Shield, AlertCircle, FileText } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { Shimmer } from "@/components/ui/shimmer";
import { KYCDetail } from "@/features/investorId/kyc/lib/kyc.types";

interface ComplianceOverviewProps {
  kycDetail: KYCDetail | null;
  loading: boolean;
}

export const ComplianceOverview: React.FC<ComplianceOverviewProps> = ({
  kycDetail,
  loading,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* PEP Status */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-5 h-5 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            PEP Status
          </span>
        </div>
        <StatusBadge variant="success">Clean</StatusBadge>
      </div>

      {/* Sanctions List Check */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-5 h-5 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            Sanctions Check
          </span>
        </div>
        <div className="inline-block px-3 py-1 rounded-full text-sm font-medium border bg-green-100 text-green-800 border-green-300">
          Clean
        </div>
      </div>

      {/* Documents Count */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-5 h-5 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            Documents
          </span>
        </div>
        <div className="text-2xl font-bold text-foreground">
          {loading ? (
            <Shimmer className="h-8 w-8" />
          ) : (
            kycDetail?.documents?.length || 0
          )}
        </div>
      </div>
    </div>
  );
};
