/**
 * Dealer Information Section
 * Displays KYC, Company, and Financial Information
 * Responsibility: Core dealer information display
 */

import { Building2, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  DealerIdentification,
  CompanyInformation,
  KycCompliance,
  FinancialInformation,
} from "@/features/dealers/types/dealer-detail.types";

interface DealerInformationProps {
  identification: DealerIdentification;
  company: CompanyInformation;
  kycCompliance: KycCompliance;
  financial: FinancialInformation;
}

export const DealerInformation: React.FC<DealerInformationProps> = ({
  company,
  kycCompliance,
  financial,
}) => {
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  };

  const getKycStatusIcon = (status: string) => {
    switch (status) {
      case "complete":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "pending":
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case "rejected":
      case "expired":
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Dealer Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="kyc" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="kyc">KYC & Compliance</TabsTrigger>
            <TabsTrigger value="company">Company Details</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
          </TabsList>

          {/* KYC & Compliance Tab */}
          <TabsContent value="kyc" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* KYC Status */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">KYC Status</h4>
                <div className="flex items-center gap-2">
                  {getKycStatusIcon(kycCompliance.kycStatus)}
                  <span className="text-sm font-medium capitalize">
                    {kycCompliance.kycStatus}
                  </span>
                </div>
                {kycCompliance.kycCompletionDate && (
                  <p className="text-xs text-gray-500">
                    Completed:{" "}
                    {new Date(
                      kycCompliance.kycCompletionDate,
                    ).toLocaleDateString()}
                  </p>
                )}
                {kycCompliance.kycExpirationDate && (
                  <p className="text-xs text-gray-500">
                    Expires:{" "}
                    {new Date(
                      kycCompliance.kycExpirationDate,
                    ).toLocaleDateString()}
                  </p>
                )}
              </div>

              {/* AML Status */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">AML & Sanctions</h4>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">AML Status:</span>
                    <StatusBadge
                      variant={
                        kycCompliance.amlStatus === "cleared"
                          ? "success"
                          : "warning"
                      }
                    >
                      {kycCompliance.amlStatus.toUpperCase()}
                    </StatusBadge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Risk Level:</span>
                    <StatusBadge
                      variant={
                        kycCompliance.amlRiskLevel === "low"
                          ? "success"
                          : "warning"
                      }
                    >
                      {kycCompliance.amlRiskLevel.toUpperCase()}
                    </StatusBadge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Sanctions Check:
                    </span>
                    <StatusBadge
                      variant={
                        kycCompliance.sanctionsCheckStatus === "passed"
                          ? "success"
                          : "destructive"
                      }
                    >
                      {kycCompliance.sanctionsCheckStatus.toUpperCase()}
                    </StatusBadge>
                  </div>
                </div>
              </div>

              {/* Compliance Officer */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Compliance Officer
                </h4>
                <p className="text-sm font-medium">
                  {kycCompliance.complianceOfficer}
                </p>
                {kycCompliance.complianceOfficerEmail && (
                  <a
                    href={`mailto:${kycCompliance.complianceOfficerEmail}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {kycCompliance.complianceOfficerEmail}
                  </a>
                )}
              </div>

              {/* Last Audit */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Compliance Audit
                </h4>
                {kycCompliance.lastAuditDate && (
                  <p className="text-sm text-gray-600">
                    Date:{" "}
                    {new Date(kycCompliance.lastAuditDate).toLocaleDateString()}
                  </p>
                )}
                {kycCompliance.auditResult && (
                  <StatusBadge
                    variant={
                      kycCompliance.auditResult === "pass"
                        ? "success"
                        : "destructive"
                    }
                  >
                    {kycCompliance.auditResult.toUpperCase()}
                  </StatusBadge>
                )}
              </div>

              {/* Document Verification */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Document Verification
                </h4>
                <StatusBadge
                  variant={
                    kycCompliance.documentVerificationStatus === "verified"
                      ? "success"
                      : "warning"
                  }
                >
                  {kycCompliance.documentVerificationStatus.toUpperCase()}
                </StatusBadge>
              </div>

              {/* Beneficial Ownership */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Beneficial Ownership
                </h4>
                <StatusBadge
                  variant={
                    kycCompliance.beneficialOwnershipDisclosed
                      ? "success"
                      : "warning"
                  }
                >
                  {kycCompliance.beneficialOwnershipDisclosed
                    ? "DISCLOSED"
                    : "NOT DISCLOSED"}
                </StatusBadge>
              </div>

              {/* Regulatory Approvals */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Regulatory Approvals
                </h4>
                <ul className="space-y-1">
                  {kycCompliance.regulatoryApprovals.map((approval, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-gray-600 flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      {approval}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>

          {/* Company Details Tab */}
          <TabsContent value="company" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Registration</h4>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="text-gray-600">Registration #:</span>{" "}
                    {company.registrationNumber}
                  </p>
                  <p>
                    <span className="text-gray-600">Tax ID:</span>{" "}
                    {company.taxId}
                  </p>
                  <p>
                    <span className="text-gray-600">Company Type:</span>{" "}
                    {company.companyType.replace(/_/g, " ").toUpperCase()}
                  </p>
                  <p>
                    <span className="text-gray-600">Incorporation Date:</span>{" "}
                    {new Date(company.incorporationDate).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="text-gray-600">Jurisdiction:</span>{" "}
                    {company.incorporationJurisdiction}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Operations</h4>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="text-gray-600">Employees:</span>{" "}
                    {company.employeeCount.toLocaleString()}
                  </p>
                  <p>
                    <span className="text-gray-600">Company Size:</span>{" "}
                    {company.companySize.toUpperCase()}
                  </p>
                  <p>
                    <span className="text-gray-600">Sector:</span>{" "}
                    {company.industrySector}
                  </p>
                  <p>
                    <span className="text-gray-600">Years in Operation:</span>{" "}
                    {company.yearsInOperation}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Structure</h4>
                <div className="space-y-1 text-sm">
                  {company.parentCompany && (
                    <p>
                      <span className="text-gray-600">Parent Company:</span>{" "}
                      {company.parentCompany}
                    </p>
                  )}
                  {company.subsidiaries.length > 0 && (
                    <div>
                      <p className="text-gray-600 mb-1">Subsidiaries:</p>
                      <ul className="ml-4 space-y-1">
                        {company.subsidiaries.map((sub, idx) => (
                          <li key={idx} className="text-gray-700">
                            • {sub}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Office Locations
                </h4>
                <div className="space-y-2">
                  {company.officeLocations.map((office, idx) => (
                    <div key={idx} className="text-sm bg-gray-50 p-2 rounded">
                      <p className="font-medium capitalize">
                        {office.type}: {office.city}
                      </p>
                      <p className="text-gray-600 text-xs">{office.address}</p>
                      <p className="text-gray-600 text-xs">
                        {office.country}, {office.postalCode}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Business Description
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {company.businessDescription}
                </p>
              </div>

              <div className="md:col-span-2 space-y-2">
                <h4 className="font-semibold text-gray-700">Banking Details</h4>
                <div className="bg-gray-50 p-4 rounded space-y-1 text-sm">
                  <p>
                    <span className="text-gray-600">Account Holder:</span>{" "}
                    {company.bankAccount.accountHolder}
                  </p>
                  <p>
                    <span className="text-gray-600">Account #:</span>{" "}
                    {company.bankAccount.accountNumber}
                  </p>
                  <p>
                    <span className="text-gray-600">Bank:</span>{" "}
                    {company.bankAccount.bankName}
                  </p>
                  <p>
                    <span className="text-gray-600">SWIFT:</span>{" "}
                    {company.bankAccount.swiftCode}
                  </p>
                  {company.bankAccount.iban && (
                    <p>
                      <span className="text-gray-600">IBAN:</span>{" "}
                      {company.bankAccount.iban}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Financial Tab */}
          <TabsContent value="financial" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Credit Information
                </h4>
                <div className="space-y-2 text-sm">
                  {financial.creditRating && (
                    <p>
                      <span className="text-gray-600">Credit Rating:</span>{" "}
                      {financial.creditRating}
                    </p>
                  )}
                  <p>
                    <span className="text-gray-600">Credit Limit:</span>{" "}
                    {formatCurrency(financial.creditLimit)}
                  </p>
                  <div className="w-full bg-gray-200 rounded h-2">
                    <div
                      className="bg-blue-600 h-2 rounded"
                      style={{
                        width: `${(financial.creditUtilization / financial.creditLimit) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Utilized: {formatCurrency(financial.creditUtilization)} (
                    {Math.round(
                      (financial.creditUtilization / financial.creditLimit) *
                        100,
                    )}
                    %)
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Financial Position
                </h4>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="text-gray-600">Net Worth:</span>{" "}
                    {formatCurrency(financial.netWorth)}
                  </p>
                  <p>
                    <span className="text-gray-600">Annual Revenue:</span>{" "}
                    {formatCurrency(financial.annualRevenue)}
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-gray-600">Profitability:</span>
                    <StatusBadge
                      variant={
                        financial.profitability === "profitable"
                          ? "success"
                          : "warning"
                      }
                    >
                      {financial.profitability.toUpperCase()}
                    </StatusBadge>
                  </p>
                  <p>
                    <span className="text-gray-600">Default History:</span>{" "}
                    {financial.defaultHistory} incidents
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Account Balances
                </h4>
                <div className="space-y-2">
                  {financial.accountBalance.map((balance, idx) => (
                    <div key={idx} className="text-sm bg-gray-50 p-2 rounded">
                      <p className="font-medium">{balance.currency}</p>
                      <div className="grid grid-cols-2 gap-2 mt-1 text-xs text-gray-600">
                        <p>Total: {formatCurrency(balance.total)}</p>
                        <p>Available: {formatCurrency(balance.available)}</p>
                        <p>Locked: {formatCurrency(balance.locked)}</p>
                        {balance.interestEarned && (
                          <p>
                            Interest: {formatCurrency(balance.interestEarned)}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Recent Settlements
                </h4>
                <div className="space-y-1">
                  {financial.settlementStatus
                    .slice(0, 3)
                    .map((settlement, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
                      >
                        <div>
                          <p className="font-medium">
                            {new Date(settlement.date).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-gray-600">
                            {settlement.currency}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">
                            {formatCurrency(settlement.amount)}
                          </p>
                          <StatusBadge
                            variant={
                              settlement.status === "settled"
                                ? "success"
                                : "warning"
                            }
                            className="text-xs"
                          >
                            {settlement.status.toUpperCase()}
                          </StatusBadge>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
