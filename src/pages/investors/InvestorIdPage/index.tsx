import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  Download,
  MoreVertical,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react";
import {
  InvestorProfileSection,
  ContactCommunicationSection,
  AccountAuthenticationSection,
  KycComplianceSection,
  InvestmentProfileSection,
  PortfolioHoldingsSection,
  TransactionHistorySection,
  FinancialInformationSection,
  WalletPaymentSection,
  PermissionsAccessSection,
  RiskComplianceSection,
  SecondaryMarketSection,
  BrokerAdvisorSection,
  ReportingAnalyticsSection,
  CommunicationAlertsSection,
  DocumentsLegalSection,
  ActivityMetricsSection,
  SupportServiceSection,
  CustomTagsSection,
} from "./sections";
import { DUMMY_INVESTOR } from "./data/investorData";

export const InvestorIdPage: React.FC = () => {
  const { id, symbol } = useParams<{ id: string; symbol?: string }>();
  const pathname = window.location.pathname;
  const marketType = pathname.includes("/primary/")
    ? "primary"
    : pathname.includes("/secondary/")
      ? "secondary"
      : pathname.includes("/private/")
        ? "private"
        : null;
  const investor = DUMMY_INVESTOR;
  const memberId = id ? parseInt(id, 10) : undefined;

  console.log("id from params: ", id);
  console.log("Member Id (parsed): ", memberId);
  console.log("Market Type: ", marketType);
  console.log("Symbol: ", symbol);

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Breadcrumb */}
      <div className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link to="/" className="hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <ChevronRight className="w-4 h-4" />
            {marketType && symbol && (
              <>
                <Link
                  to={`/markets/${marketType}`}
                  className="hover:text-foreground transition-colors"
                >
                  {marketType.charAt(0).toUpperCase() + marketType.slice(1)}{" "}
                  Market
                </Link>
                <ChevronRight className="w-4 h-4" />
                <Link
                  to={`/markets/${marketType}/${symbol}`}
                  className="hover:text-foreground transition-colors"
                >
                  {symbol}
                </Link>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
            <span className="text-foreground">Investor Details</span>
          </div>

          {/* Page Title & Actions */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                {investor.profile.legalName}
              </h1>
              <p className="text-muted-foreground mt-2">
                Investor ID:{" "}
                <span className="font-mono font-semibold">
                  {investor.profile.id}
                </span>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-foreground">
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">Email</span>
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-foreground">
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">Call</span>
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-foreground">
                <MessageSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Message</span>
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-foreground">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export</span>
              </button>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors text-foreground">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto space-y-6">
        {/* Section 1: Investor Profile */}
        <InvestorProfileSection profile={investor.profile} />

        {/* Section 2: Contact & Communication */}
        <ContactCommunicationSection memberId={memberId} />

        {/* Section 3: Account & Authentication */}
        <AccountAuthenticationSection
          memberId={memberId}
          account={investor.account}
        />

        {/* Section 4: KYC & Compliance */}
        <KycComplianceSection kyc={investor.kyc} memberId={memberId} />

        {/* Section 5: Investment Profile & Preferences */}
        <InvestmentProfileSection memberId={memberId} />

        {/* Section 6: Portfolio & Holdings */}
        <PortfolioHoldingsSection userId={memberId} />

        {/* Section 7: Transaction History */}
        <TransactionHistorySection userId={memberId} />

        {/* Section 8: Financial Information */}
        <FinancialInformationSection
          financial={investor.financial}
          memberId={memberId}
          marketType={marketType ?? undefined}
        />

        {/* Section 9: Wallet & Payment Methods */}
        <WalletPaymentSection walletPayment={investor.walletPayment} />

        {/* Section 10: Permissions & Access Control */}
        <PermissionsAccessSection permissions={investor.permissions} />

        {/* Section 11: Risk & Compliance Dashboard */}
        <RiskComplianceSection riskCompliance={investor.riskCompliance} />

        {/* Section 12: Secondary Market Specific */}
        <SecondaryMarketSection secondaryMarket={investor.secondaryMarket} />

        {/* Section 13: Broker/Advisor Information */}
        <BrokerAdvisorSection brokerAdvisor={investor.brokerAdvisor} />

        {/* Section 14: Reporting & Analytics */}
        <ReportingAnalyticsSection reporting={investor.reporting} />

        {/* Section 15: Communication & Alerts */}
        <CommunicationAlertsSection communication={investor.communication} />

        {/* Section 16: Documents & Legal */}
        <DocumentsLegalSection documents={investor.documents} />

        {/* Section 17: Activity Metrics */}
        <ActivityMetricsSection activityMetrics={investor.activityMetrics} />

        {/* Section 18: Support & Service */}
        <SupportServiceSection support={investor.support} />

        {/* Section 19: Custom Tags & Red Flags */}
        <CustomTagsSection customFields={investor.customTags} />

        {/* Footer Spacing */}
        <div className="h-12" />
      </div>
    </div>
  );
};

export default InvestorIdPage;
