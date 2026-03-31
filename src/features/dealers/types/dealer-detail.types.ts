/**
 * Comprehensive Dealer Detail Types
 * Single source of truth for all dealer-related type definitions
 */

export type DealerStatus = "active" | "inactive" | "suspended" | "under_review";
export type KycStatus =
  | "complete"
  | "pending"
  | "rejected"
  | "expired"
  | "under_review";
export type AmlRiskLevel = "low" | "medium" | "high" | "extreme";
export type AmlStatus = "cleared" | "flagged" | "under_investigation";
export type ComplianceAuditResult = "pass" | "fail" | "pending";
export type OfferStatus =
  | "all"
  | "active"
  | "pending"
  | "completed"
  | "disputed"
  | "cancelled";
export type OrderStatus =
  | "all"
  | "active"
  | "pending"
  | "completed"
  | "disputed"
  | "cancelled";
export type OrderType = "buy" | "sell" | "short";
export type OrderValidity = "day" | "gtc" | "ioc" | "fok";

// ============ DEALER IDENTIFICATION ============
export interface DealerIdentification {
  dealerId: string;
  dealerCode: string;
  legalName: string;
  tradingName?: string;
  status: DealerStatus;
  registrationDate: string;
  expirationDate?: string;
  dealerType: "retail" | "institutional" | "market_maker" | "broker_dealer";
  contactEmail: string;
  contactPhone: string;
  address: string;
  secondaryContactEmail?: string;
  secondaryContactPhone?: string;
  website?: string;
  logoUrl?: string;
}

// ============ KYC & COMPLIANCE ============
export interface KycCompliance {
  kycStatus: KycStatus;
  kycCompletionDate?: string;
  kycExpirationDate?: string;
  amlRiskLevel: AmlRiskLevel;
  amlStatus: AmlStatus;
  sanctionsCheckStatus: "passed" | "failed" | "pending";
  complianceOfficer: string;
  complianceOfficerEmail?: string;
  lastAuditDate?: string;
  auditResult?: ComplianceAuditResult;
  documentVerificationStatus: "verified" | "pending" | "rejected";
  beneficialOwnershipDisclosed: boolean;
  regulatoryApprovals: string[];
}

// ============ COMPANY INFORMATION ============
export interface CompanyInformation {
  registrationNumber: string;
  taxId: string;
  companyType: "llc" | "corporation" | "partnership" | "sole_proprietor";
  incorporationDate: string;
  incorporationJurisdiction: string;
  employeeCount: number;
  companySize: "startup" | "sme" | "enterprise";
  industrySector: string;
  businessDescription: string;
  yearsInOperation: number;
  parentCompany?: string;
  subsidiaries: string[];
  officeLocations: OfficeLocation[];
  bankAccount: BankAccount;
}

export interface OfficeLocation {
  type: "headquarters" | "branch";
  address: string;
  city: string;
  country: string;
  postalCode: string;
}

export interface BankAccount {
  accountHolder: string;
  accountNumber: string;
  bankName: string;
  swiftCode: string;
  iban?: string;
}

// ============ FINANCIAL INFORMATION ============
export interface FinancialInformation {
  creditRating?: string;
  creditLimit: number;
  creditUtilization: number;
  netWorth: number;
  annualRevenue: number;
  profitability: "profitable" | "breakeven" | "loss_making";
  defaultHistory: number;
  accountBalance: AccountBalance[];
  settlementStatus: SettlementRecord[];
}

export interface AccountBalance {
  currency: string;
  total: number;
  locked: number;
  available: number;
  interestEarned?: number;
}

export interface SettlementRecord {
  date: string;
  amount: number;
  currency: string;
  status: "settled" | "pending" | "failed";
}

// ============ PORTFOLIO ============
export interface Portfolio {
  totalValue: number;
  fiatBalances: FiatBalance[];
  assets: PortfolioAsset[];
  collateral: CollateralInfo[];
  assetValue?: number;
  fiatBalance?: number;
}

export interface FiatBalance {
  currency: string;
  balance: number;
  locked: number;
  available: number;
  interestEarned: number;
}

export interface PortfolioAsset {
  assetId: string;
  assetName: string;
  assetType: string;
  quantity: number;
  currentPrice: number;
  currentValue: number;
  costBasis: number;
  unrealizedPnl: number;
  realizedPnlYtd: number;
  realizedPnlAllTime: number;
}

export interface CollateralInfo {
  assetId: string;
  assetName: string;
  quantity: number;
  value: number;
  haircutRate: number;
  availableCollateral: number;
}

// ============ OFFERS ============
export interface OffersSection {
  total: number;
  active: number;
  pending: number;
  completed: number;
  disputed: number;
  cancelled: number;
  successRate: number;
  averageValue: number;
  totalValue: number;
  statistics: OffersStatistics;
  offers: Offer[];
}

export interface OffersStatistics {
  totalMade: number;
  totalReceived: number;
  acceptanceRate: number;
  rejectionRate: number;
  averageResponseTime: number;
  byAssetType: AssetTypeBreakdown[];
  topOfferedAssets: TopAsset[];
  topRequestedAssets: TopAsset[];
}

export interface AssetTypeBreakdown {
  assetType: string;
  count: number;
  value: number;
}

export interface TopAsset {
  assetId: string;
  assetName: string;
  count: number;
  totalValue: number;
}

export interface Offer {
  offerId: string;
  assetId: string;
  assetName: string;
  assetType: string;
  quantity: number;
  offeredPrice: number;
  currentMarketPrice: number;
  priceDifference: number;
  expirationDate: string;
  datePosted: string;
  counterparty: string;
  counterpartyRating?: number;
  status:
    | "active"
    | "pending"
    | "reviewed"
    | "accepted"
    | "rejected"
    | "completed"
    | "disputed"
    | "cancelled";
  createdDate: string;
  completionDate?: string;
  settlementDate?: string;
  finalPrice?: number;
  commissionFees?: number;
  pnl?: number;
  counterpartyReview?: string;
  // Dispute fields
  disputeId?: string;
  disputeDate?: string;
  disputeStatus?: "open" | "under_review" | "resolved";
  disputeReason?: string;
  disputeDescription?: string;
  assignedArbitrator?: string;
  resolutionDetails?: string;
}

// ============ ORDERS ============
export interface OrdersSection {
  total: number;
  buyOrders: number;
  sellOrders: number;
  active: number;
  pending: number;
  completed: number;
  disputed: number;
  cancelled: number;
  successRate: number;
  averageValue: number;
  totalValue: number;
  statistics: OrdersStatistics;
  orders: Order[];
}

export interface OrdersStatistics {
  volumeOverTime: ChartDataPoint[];
  valueOverTime: ChartDataPoint[];
  buyVsSellRatio: number;
  averageExecutionTime: number;
  fillRate: number;
  partialFillRate: number;
  cancelledRate: number;
  byAssetType: AssetTypeBreakdown[];
  topTradedAssets: TopAsset[];
}

export interface Order {
  orderId: string;
  orderType: OrderType;
  assetId: string;
  assetName: string;
  quantity: number;
  filledQuantity: number;
  remainingQuantity: number;
  pricePerUnit: number;
  totalOrderValue: number;
  placedDate: string;
  status:
    | "open"
    | "partially_filled"
    | "filled"
    | "pending"
    | "cancelled"
    | "disputed";
  validity: OrderValidity;
  expirationDate: string;
  executionDate?: string;
  executionPrice?: number;
  actualFillPrice?: number;
  slippage?: number;
  fees?: number;
  netPnl?: number;
  settlementDate?: string;
  settlementStatus?: "settled" | "pending_settlement" | "failed";
  // Dispute fields
  disputeId?: string;
  disputeType?: string;
  disputeDescription?: string;
  amountInDispute?: number;
  mediatorAssigned?: string;
  expectedResolutionDate?: string;
}

// ============ PERFORMANCE & ANALYTICS ============
export interface TradingPerformance {
  totalVolume: number;
  totalValue: number;
  winRate: number;
  averageProfit: number;
  largestWin: number;
  largestLoss: number;
  profitFactor: number;
  sharpeRatio: number;
  volatility: number;
  maxDrawdown: number;
  roi: number;
  ytdPerformance: number;
  mtdPerformance: number;
  benchmarkComparison: number;
}

// ============ RISK & EXPOSURE ============
export interface RiskExposure {
  riskLevel: "low" | "medium" | "high";
  counterpartyRisk: number;
  marketRisk: number;
  liquidityRisk: number;
  creditRiskScore: number;
  currentLeverageRatio: number;
  maxLeverageAllowed: number;
  concentrationRisk: number;
  geographicRisk: number;
  valueAtRisk: number;
  openPositions: number;
  hedgePositions: number;
}

// ============ SETTLEMENT ============
export interface SettlementPayment {
  settlementFrequency: "daily" | "weekly" | "monthly";
  lastSettlementDate: string;
  nextSettlementDate: string;
  currentMonthStatus: number;
  pendingSettlements: number;
  failedSettlementsCount: number;
  settlementInstructions: BankAccount;
  paymentMethodsAccepted: string[];
  averageSettlementDelay: number;
}

// ============ COMMUNICATION ============
export interface Communication {
  accountManager: string;
  accountManagerEmail?: string;
  lastCommunicationDate?: string;
  messagesCount: number;
  openSupportTickets: number;
  escalationsCount: number;
  preferredContactMethod: "email" | "phone" | "portal";
}

// ============ REGULATORY ============
export interface Regulatory {
  approvals: RegulatoryApproval[];
  licenses: License[];
  recentFilings: Filing[];
  violations: Violation[];
  restrictions: Restriction[];
  watchlistStatus: "none" | "monitoring" | "flagged";
  investigationStatus: "none" | "ongoing" | "resolved";
}

export interface RegulatoryApproval {
  jurisdiction: string;
  approvalDate: string;
  approvalId: string;
  status: "active" | "pending" | "expired";
}

export interface License {
  licenseNumber: string;
  jurisdiction: string;
  type: string;
  issueDate: string;
  expirationDate: string;
  status: "active" | "expired" | "suspended";
}

export interface Filing {
  filingId: string;
  filingType: string;
  filingDate: string;
  status: "submitted" | "under_review" | "approved" | "rejected";
}

export interface Violation {
  violationId: string;
  violationType: string;
  violationDate: string;
  severity: "minor" | "major" | "critical";
  status: "open" | "under_review" | "resolved";
}

export interface Restriction {
  restrictionId: string;
  restrictionType: string;
  description: string;
  effectiveDate: string;
  expirationDate?: string;
}

// ============ ACTIVITY LOG ============
export interface ActivityLog {
  logId: string;
  timestamp: string;
  action: string;
  category:
    | "login"
    | "transaction"
    | "account_change"
    | "access_change"
    | "document_change"
    | "audit";
  details: string;
  performedBy: string;
  ipAddress?: string;
  location?: string;
}

// ============ CHART DATA ============
export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

// ============ COMPLETE DEALER DETAIL OBJECT ============
export interface DealerDetail {
  identification: DealerIdentification;
  kycCompliance: KycCompliance;
  company: CompanyInformation;
  financial: FinancialInformation;
  portfolio: Portfolio;
  offers: OffersSection;
  orders: OrdersSection;
  performance: TradingPerformance;
  riskExposure: RiskExposure;
  settlement: SettlementPayment;
  communication: Communication;
  regulatory: Regulatory;
  activityLog: ActivityLog[];
  notifications?: Notification[];
  advancedAnalytics?: AdvancedAnalytics;
  reports?: Report[];
  integrations?: Integration[];
}

// ============ PHASE 3 - NOTIFICATIONS & ALERTS ============
export interface Notification {
  notificationId: string;
  type: "alert" | "warning" | "info" | "success";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: "low" | "medium" | "high" | "critical";
  actionUrl?: string;
}

// ============ PHASE 3 - ADVANCED ANALYTICS ============
export interface AdvancedAnalytics {
  predictedRisk: number;
  anomalyDetectionScore: number;
  behaviorAnalysis: BehaviorMetric[];
  predictiveTrends: TrendPrediction[];
  correlationAnalysis: Correlation[];
  customMetrics: CustomMetric[];
}

export interface BehaviorMetric {
  metric: string;
  score: number;
  trend: "increasing" | "decreasing" | "stable";
  lastUpdated: string;
}

export interface TrendPrediction {
  prediction: string;
  confidence: number;
  timeframe: string;
  impact: "positive" | "negative" | "neutral";
}

export interface Correlation {
  asset1: string;
  asset2: string;
  correlationCoefficient: number;
  significance: number;
}

export interface CustomMetric {
  name: string;
  value: number;
  unit: string;
  threshold: number;
  status: "normal" | "warning" | "critical";
}

// ============ PHASE 3 - CUSTOM REPORTS ============
export interface Report {
  reportId: string;
  reportType: "performance" | "risk" | "compliance" | "custom";
  title: string;
  generatedDate: string;
  reportPeriod: string;
  status: "generated" | "pending" | "failed";
  fileSize: number;
  downloadUrl?: string;
}

// ============ PHASE 3 - EXTERNAL INTEGRATIONS ============
export interface Integration {
  integrationId: string;
  integrationName: string;
  provider: string;
  status: "active" | "inactive" | "error" | "pending";
  lastSync: string;
  nextSync: string;
  syncStatus: "success" | "partial" | "failed";
  recordCount: number;
}
