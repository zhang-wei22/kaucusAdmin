import React from "react";
import { KYCDetail } from "@/features/investorId/kyc/lib/kyc.types";
import { IdentificationInfo } from "./IdentificationInfo";
import { KycReviewStatus } from "./KycReviewStatus";
import { KycDocuments } from "./KycDocuments";

interface KycComplianceAPIDataProps {
  kycDetail: KYCDetail;
}

export const KycComplianceAPIData: React.FC<KycComplianceAPIDataProps> = ({
  kycDetail,
}) => {
  return (
    <>
      {/* Identification Information from API */}
      <IdentificationInfo kycDetail={kycDetail} />

      {/* KYC Review Status from API */}
      <KycReviewStatus kycDetail={kycDetail} />

      {/* Documents from API */}
      <KycDocuments kycDetail={kycDetail} />
    </>
  );
};
