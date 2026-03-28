/**
 * Dealer Information Section
 * Displays KYC, Company, and Financial Information
 * Responsibility: Core dealer information display
 */

import { Building2, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import ApiClient from "@/exchange/client";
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

interface KycData {
  kyc_status: string;
  completed_date: string;
  compliance_officer: {
    email: string;
    id: string;
    name: string | null;
  };
  documents: {
    name: string;
    verification_status: string;
  }[];
}

interface CompanyData {
  banking_details: {
    account_holder: string;
    account_number: string;
    bank_name: string;
    iban: string;
    swift: string;
  };
  business_description: string;
  company_size: string;
  company_type: string;
  employees_count: string;
  incorporation_date: string;
  jurisdiction: string;
  office_locations: {
    address_line_1: string;
    country: string;
    label: string;
  }[];
  parent_company: string;
  registration_number: string;
  sector: string;
  subsidiaries: string[];
  tax_id: string;
  years_in_operation: string;
}

export const DealerInformation: React.FC<DealerInformationProps> = ({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  company: _company,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  kycCompliance: _kycCompliance,
  financial,
}) => {
  const { id } = useParams<{ id?: string }>();
  const [kycData, setKycData] = useState<KycData | null>(null);
  const [kycLoading, setKycLoading] = useState(true);
  const [kycError, setKycError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("kyc");
  const [companyData, setCompanyData] = useState<CompanyData | null>(null);
  const [companyLoading, setCompanyLoading] = useState(false);
  const [companyError, setCompanyError] = useState<string | null>(null);

  useEffect(() => {
    const fetchKycData = async () => {
      if (!id) return;
      setKycLoading(true);
      setKycError(null);
      try {
        const response = await new ApiClient("broker").get(
          `/admin/company/dealers/${id}/info/kyc`
        );
        if (response?.data?.data) {
          setKycData(response.data.data);
        } else {
          setKycError("KYC data not found");
        }
      } catch (error) {
        console.error("Failed to load KYC data", error);
        setKycError("Failed to load KYC data");
      } finally {
        setKycLoading(false);
      }
    };
    fetchKycData();
  }, [id]);

  const fetchCompanyData = useCallback(async () => {
    if (!id) return;
    setCompanyLoading(true);
    setCompanyError(null);
    try {
      const response = await new ApiClient("broker").get(
        `/admin/company/dealers/${id}/info/company-details`
      );
      if (response?.data?.data) {
        setCompanyData(response.data.data);
      } else {
        setCompanyError("Company data not found");
      }
    } catch (error) {
      console.error("Failed to load company data", error);
      setCompanyError("Failed to load company data");
    } finally {
      setCompanyLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (activeTab === "company" && !companyData && !companyLoading) {
      fetchCompanyData();
    }
  }, [activeTab, companyData, companyLoading, fetchCompanyData]);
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
      case "approved":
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

  const KycSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
        </div>
      ))}
    </div>
  );

  const CompanySkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div key={idx} className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
        </div>
      ))}
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Dealer Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="kyc" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="kyc">KYC & Compliance</TabsTrigger>
            <TabsTrigger value="company">Company Details</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
          </TabsList>

          {/* KYC & Compliance Tab */}
          <TabsContent value="kyc" className="space-y-4">
            {kycLoading ? (
              <KycSkeleton />
            ) : kycError ? (
              <div className="text-center text-red-600">{kycError}</div>
            ) : kycData ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* KYC Status */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-700">KYC Status</h4>
                  <div className="flex items-center gap-2">
                    {getKycStatusIcon(kycData.kyc_status)}
                    <span className="text-sm font-medium capitalize">
                      {kycData.kyc_status}
                    </span>
                  </div>
                  {kycData.completed_date && (
                    <p className="text-sm text-gray-500">
                      Completed:{" "}
                      {new Date(kycData.completed_date).toLocaleDateString()}
                    </p>
                  )}
                </div>

                {/* Compliance Officer */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-700">
                    Compliance Officer
                  </h4>
                  <p className="text-sm font-medium">
                    {kycData.compliance_officer.name || "N/A"}
                  </p>
                  <a
                    href={`mailto:${kycData.compliance_officer.email}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {kycData.compliance_officer.email}
                  </a>
                </div>

                {/* Documents */}
                <div className="space-y-2 md:col-span-2">
                  <h4 className="font-semibold text-gray-700">Documents</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {kycData.documents.map((doc, idx) => (
                      <div key={idx} className="bg-gray-50 p-3 rounded">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{doc.name}</span>
                          <StatusBadge
                            variant={
                              doc.verification_status === "verified"
                                ? "success"
                                : doc.verification_status === "pending"
                                  ? "warning"
                                  : "destructive"
                            }
                          >
                            {doc.verification_status.toUpperCase()}
                          </StatusBadge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </TabsContent>

          {/* Company Details Tab */}
          <TabsContent value="company" className="space-y-4">
            {companyLoading ? (
              <CompanySkeleton />
            ) : companyError ? (
              <div className="text-center text-red-600">{companyError}</div>
            ) : companyData ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-700">Registration</h4>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="text-gray-600">Registration No:</span>{" "}
                      {companyData.registration_number || '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Tax ID:</span>{" "}
                      {companyData.tax_id || '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Company Type:</span>{" "}
                      {companyData.company_type ? companyData.company_type.replace(/_/g, " ").toUpperCase() : '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Incorporation Date:</span>{" "}
                      {companyData.incorporation_date ? new Date(companyData.incorporation_date).toLocaleDateString() : '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Jurisdiction:</span>{" "}
                      {companyData.jurisdiction || '-'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-700">Operations</h4>
                  <div className="space-y-1 text-sm">
                    <p>
                      <span className="text-gray-600">Employees:</span>{" "}
                      {companyData.employees_count ? parseInt(companyData.employees_count).toLocaleString() : '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Company Size:</span>{" "}
                      {companyData.company_size || '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Sector:</span>{" "}
                      {companyData.sector || '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Years in Operation:</span>{" "}
                      {companyData.years_in_operation || '-'}
                    </p>
                  </div>
                </div>

                {/* <div className="space-y-2">
                  <h4 className="font-semibold text-gray-700">Structure</h4>
                  <div className="space-y-1 text-sm">
                    {companyData.parent_company && (
                      <p>node config/db.js
[dotenv@17.3.1] injecting env (6) from .env -- tip: 🔐 prevent committing .env to code: https://dotenvx.com/precommit
[]

                        <span className="text-gray-600">Parent Company:</span>{" "}
                        {companyData.parent_company}
                      </p>
                    )}
                    {companyData.subsidiaries && companyData.subsidiaries.length > 0 && (
                      <div>
                        <p className="text-gray-600 mb-1">Subsidiaries:</p>
                        <ul className="ml-4 space-y-1">
                          {companyData.subsidiaries.map((sub: string, idx: number) => (
                            <li key={idx} className="text-gray-700">
                              • {sub}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div> */}

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-700">
                    Office Locations
                  </h4>
                  <div className="space-y-2">
                    {companyData.office_locations && companyData.office_locations.length > 0 ? companyData.office_locations.map((office, idx) => (
                      <div key={idx} className="text-md bg-gray-50 p-2 rounded">
                        <p className="font-medium capitalize">
                          {office.label}
                        </p>
                        <p className="text-gray-600 text-sm">{office.address_line_1}</p>
                        <p className="text-gray-600 text-sm">
                          {office.country}
                        </p>
                      </div>
                    )) : '-'}
                  </div>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <h4 className="font-semibold text-gray-700">
                    Business Description
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {companyData.business_description || '-'}
                  </p>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <h4 className="font-semibold text-gray-700">Banking Details</h4>
                  <div className="bg-gray-50 p-4 rounded space-y-1 text-sm">
                    <p>
                      <span className="text-gray-600">Account Holder:</span>{" "}
                      {companyData.banking_details?.account_holder || '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Account #:</span>{" "}
                      {companyData.banking_details?.account_number || '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">Bank:</span>{" "}
                      {companyData.banking_details?.bank_name || '-'}
                    </p>
                    <p>
                      <span className="text-gray-600">SWIFT:</span>{" "}
                      {companyData.banking_details?.swift || '-'}
                    </p>
                    {companyData.banking_details?.iban && (
                      <p>
                        <span className="text-gray-600">IBAN:</span>{" "}
                        {companyData.banking_details.iban}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : null}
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
                  <p className="text-sm text-gray-500">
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
                      <div className="grid grid-cols-2 gap-2 mt-1 text-sm text-gray-600">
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
                          <p className="text-sm text-gray-600">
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
                            className="text-sm"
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
