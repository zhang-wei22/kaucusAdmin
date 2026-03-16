import React from "react";
import { Shield } from "lucide-react";
import { KYCDetail } from "@/features/investorId/kyc/lib/kyc.types";

interface IdentificationInfoProps {
  kycDetail: KYCDetail;
}

export const IdentificationInfo: React.FC<IdentificationInfoProps> = ({
  kycDetail,
}) => {
  return (
    <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-200/30 dark:bg-blue-950/20">
      <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
        <Shield className="w-5 h-5 text-blue-500" />
        Identification Information
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-muted-foreground uppercase font-semibold">
            ID Type
          </p>
          <p className="text-base font-semibold text-foreground mt-1">
            {kycDetail.identification?.id_type || "Not Available"}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase font-semibold">
            ID Number
          </p>
          <p className="text-base font-semibold text-foreground mt-1 font-mono">
            {kycDetail.identification?.id_number || "Not Available"}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase font-semibold">
            Tax ID
          </p>
          <p className="text-base font-semibold text-foreground mt-1 font-mono">
            {kycDetail.identification?.tax_id || "Not Available"}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase font-semibold">
            Company Reg Number
          </p>
          <p className="text-base font-semibold text-foreground mt-1 font-mono">
            {kycDetail.identification.company_reg_number || "Not Available"}
          </p>
        </div>
      </div>
    </div>
  );
};
