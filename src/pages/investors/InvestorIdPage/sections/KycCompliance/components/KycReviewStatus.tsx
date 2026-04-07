import React from "react";
import { Shield } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { KYCDetail } from "@/features/investorId/kyc/lib/kyc.types";

interface KycReviewStatusProps {
  kycDetail: KYCDetail;
}

export const KycReviewStatus: React.FC<KycReviewStatusProps> = ({
  kycDetail,
}) => {
  return (
    <div className="p-4 rounded-lg bg-purple-50/50 border border-purple-200/30 dark:bg-purple-950/20">
      <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
        <Shield className="w-5 h-5 text-purple-500" />
        KYC Review Status
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-muted-foreground uppercase font-semibold">
            Review Level
          </p>
          <p className="text-base font-semibold text-foreground mt-1 capitalize">
            {kycDetail.level}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase font-semibold">
            Review Status
          </p>
          <div className="mt-1">
            <StatusBadge
              variant={
                kycDetail.status === "approved"
                  ? "success"
                  : kycDetail.status === "pending"
                    ? "warning"
                    : "destructive"
              }
            >
              {kycDetail.status.charAt(0).toUpperCase() +
                kycDetail.status.slice(1)}
            </StatusBadge>
          </div>
        </div>
        {kycDetail.rejection_reason && (
          <div>
            <p className="text-xs text-muted-foreground uppercase font-semibold">
              Rejection Reason
            </p>
            <p className="text-base font-semibold text-foreground mt-1">
              {kycDetail.rejection_reason}
            </p>
          </div>
        )}
        <div>
          <p className="text-xs text-muted-foreground uppercase font-semibold">
            Reviewed By
          </p>
          <p className="text-base font-semibold text-foreground mt-1">
            {kycDetail.reviewed_by}
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="text-xs text-muted-foreground uppercase font-semibold">
            Reviewed At
          </p>
          <p className="text-base font-semibold text-foreground mt-1">
            {new Date(kycDetail.reviewed_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>
    </div>
  );
};
