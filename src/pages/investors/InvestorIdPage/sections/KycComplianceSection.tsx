import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { KycCompliance } from "../types";
import { useKycCompliance } from "./KycCompliance/hooks/useKycCompliance";
import {
  ComplianceOverview,
  KycComplianceLoading,
  KycComplianceError,
  KycComplianceNoMemberId,
  KycComplianceAPIData,
  ComplianceNotes,
} from "./KycCompliance/components";

interface KycComplianceSectionProps {
  kyc: KycCompliance;
  memberId?: number;
}

export const KycComplianceSection: React.FC<KycComplianceSectionProps> = ({
  kyc,
  memberId,
}) => {
  const { kycDetail, loading, error, sectionRef } = useKycCompliance(memberId);

  return (
    <Card ref={sectionRef} className="border-l-4 border-l-purple-500">
      <CardHeader className="pb-3">
        <CardTitle>KYC & Compliance</CardTitle>
        <CardDescription>
          Know Your Customer verification and compliance status
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Compliance Status Overview - Hardcoded PEP & Sanctions */}
        <ComplianceOverview kycDetail={kycDetail} loading={loading} />

        {/* API Data Section - Identification & Review Status */}
        {memberId ? (
          loading ? (
            <KycComplianceLoading />
          ) : error ? (
            <KycComplianceError error={error} />
          ) : kycDetail ? (
            <KycComplianceAPIData kycDetail={kycDetail} />
          ) : null
        ) : (
          <KycComplianceNoMemberId />
        )}

        {/* Compliance Notes */}
        <ComplianceNotes kyc={kyc} />
      </CardContent>
    </Card>
  );
};
