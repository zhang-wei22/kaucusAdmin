// Investor Profile Types
export interface InvestorProfile {
  id: string;
  legalName: string;
  investorType: "Individual" | "Fund" | "Corporation" | "Partnership" | "Trust";
  profilePhoto?: string;
  registrationDate: string;
  kycStatus: "verified" | "pending" | "rejected" | "expired";
  riskProfile: "conservative" | "moderate" | "aggressive";
  investorTier: "accredited" | "institutional" | "retail" | "high-net-worth";
}

// Contact & Communication Types
export interface Contact {
  email: string;
  primaryPhone: string;
  secondaryPhone?: string;
  officeAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  preferredContactMethod: "email" | "phone" | "portal";
  timezone: string;
  primaryContactPerson: string;
  primaryContactRole: string;
}

// Account & Authentication Types
export interface Account {
  status: "active" | "suspended" | "frozen" | "inactive";
  lastLogin: string;
  twoFactorEnabled: boolean;
  accountCreatedDate: string;
  accountUpdatedDate: string;
  loginHistory: LoginRecord[];
}

export interface LoginRecord {
  date: string;
  time: string;
  ipAddress: string;
  location: string;
  deviceType: string;
}

// KYC/Compliance Types
export interface KycCompliance {
  governmentIdType: "passport" | "national_id" | "drivers_license";
  governmentIdNumber: string;
  dateOfBirth?: string;
  companyRegNumber?: string;
  taxId: string;
  pepStatus: boolean;
  sanctionsListCheck: "clean" | "under_review" | "flagged";
  kycDocuments: KycDocument[];
  complianceNotes: string;
}

export interface KycDocument {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  status: "verified" | "pending" | "rejected";
  expiryDate?: string;
}

// Investment Profile & Preferences Types
export interface InvestmentProfile {
  investmentObjectives: string[];
  preferredAssetClasses: string[];
  riskToleranceLevel: string;
  experienceLevel: "beginner" | "intermediate" | "advanced";
  investmentStrategy: string[];
  sectorPreferences: string[];
  geographicPreferences: string[];
  minimumInvestmentAmount: number;
  maximumInvestmentExposure: number;
  blacklistedAssets: string[];
}

// Portfolio & Holdings Types
export interface Portfolio {
  totalValue: number;
  currency: string;
  numberOfInvestments: number;
  holdings: Holding[];
  assetAllocation: AssetAllocation[];
  diversificationRatio: number | null;
  performanceYTD: number | null;
}

export interface Holding {
  id: string;
  name: string;
  type: string;
  quantity: number;
  purchaseDate: string;
  costBasis: number;
  currentValue: number;
  unrealizedPnL: number;
  percentageOfPortfolio: number;
}

export interface AssetAllocation {
  assetClass: string;
  percentage: number;
  value: number;
}

// Transaction History Types
export interface TransactionHistory {
  totalTransactions: number;
  buyOrders: Order[];
  sellOrders: Order[];
}

export interface Order {
  id: string;
  date: string;
  type: "buy" | "sell";
  assetName: string;
  quantity: number;
  executionPrice: number;
  totalAmount: number;
  status: "pending" | "executed" | "cancelled";
  fees: number;
}

// Financial Information Types
export interface FinancialInfo {
  totalCapitalDeployed: number;
  availableCash: number;
  fundsOnHold: number;
  monthlyInvestmentTrend: MonthlyTrend[];
  largestInvestment: number;
  averageInvestmentSize: number;
  portfolioVolatility: number;
  dividendIncome: number;
  realizedGains: number;
  realizedLosses: number;
}

export interface MonthlyTrend {
  month: string;
  amount: number;
}

// Wallet & Payment Types
export interface WalletPayment {
  wallets: Wallet[];
  bankAccounts: BankAccount[];
  paymentMethods: PaymentMethod[];
  preferredDepositMethod: string;
  transactionLimits: TransactionLimits;
}

export interface Wallet {
  id: string;
  currency: string;
  balance: number;
  address?: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountType: string;
  verified: boolean;
}

export interface PaymentMethod {
  id: string;
  type: "credit_card" | "bank_transfer" | "wire" | "crypto";
  lastFour?: string;
  expiryDate?: string;
  verified: boolean;
}

export interface TransactionLimits {
  maxDeposit: number;
  maxWithdrawal: number;
  dailyLimit: number;
}

// Permissions & Access Types
export interface Permissions {
  role: string;
  grantedPermissions: string[];
  apiAccess: boolean;
  apiKey?: string;
  delegationStatus: string;
  advisorManager?: string;
  powerOfAttorney: boolean;
}

// Reporting & Analytics Types
export interface ReportingAnalytics {
  preferredReportFormat: string;
  reportFrequency: string;
  performanceBenchmarks: string[];
  riskMetrics: RiskMetric[];
  taxReporting: TaxReport;
  accountStatements: Statement[];
}

export interface RiskMetric {
  name: string;
  value: number;
  benchmark: number;
}

export interface TaxReport {
  totalGains: number;
  totalLosses: number;
  netCapitalGain: number;
  filingStatus: string;
}

export interface Statement {
  id: string;
  date: string;
  period: string;
  type: string;
  url: string;
}

// Communication & Alerts Types
export interface CommunicationAlerts {
  lastContactDate: string;
  contactNotes: ContactNote[];
  alertsEnabled: boolean;
  alertTypes: string[];
  subscribedUpdates: string[];
  communicationPreferences: CommunicationPreference[];
}

export interface ContactNote {
  date: string;
  note: string;
  contactedBy: string;
  method: string;
}

export interface CommunicationPreference {
  type: string;
  frequency: string;
  channel: string;
  enabled: boolean;
}

// Secondary Market Specific Types
export interface SecondaryMarketInfo {
  participationStatus: "active" | "suspended";
  liquidityPreference: "buyer" | "seller" | "both";
  watchlist: WatchlistItem[];
  bidAskHistory: BidAsk[];
  secondaryMarketPositions: Position[];
  priceImprovementHistory: PriceImprovement[];
}

export interface WatchlistItem {
  id: string;
  assetName: string;
  currentPrice: number;
  targetPrice: number;
  addedDate: string;
}

export interface BidAsk {
  id: string;
  assetName: string;
  bidPrice: number;
  askPrice: number;
  date: string;
  status: "active" | "filled" | "cancelled";
}

export interface Position {
  id: string;
  assetName: string;
  buyInterest: boolean;
  sellInterest: boolean;
  quantity?: number;
  minimumPrice?: number;
}

export interface PriceImprovement {
  id: string;
  assetName: string;
  offerPrice: number;
  executionPrice: number;
  gain: number;
  date: string;
}

// Broker/Advisor Information Types
export interface BrokerAdvisorInfo {
  assignedBroker: string;
  brokerCommissionRate: number;
  accountManager: string;
  relationshipManager: string;
  supportTier: string;
}

// Risk & Compliance Dashboard Types
export interface RiskCompliance {
  riskScore: number;
  concentrationRisk: ConcentrationRisk;
  counterpartyRisk: CounterpartyRisk;
  liquidityRisk: LiquidityRisk;
  currencyRisk: CurrencyRisk;
  complianceViolations: Violation[];
  auditTrail: AuditEntry[];
}

export interface ConcentrationRisk {
  status: "low" | "medium" | "high";
  largestPosition: number;
  recommendation: string;
}

export interface CounterpartyRisk {
  exposures: CounterpartyExposure[];
}

export interface CounterpartyExposure {
  counterparty: string;
  exposure: number;
  percentage: number;
}

export interface LiquidityRisk {
  illiquidAssets: number;
  liquidityScore: number;
  timeToExit: string;
}

export interface CurrencyRisk {
  exposures: CurrencyExposure[];
}

export interface CurrencyExposure {
  currency: string;
  amount: number;
  percentage: number;
}

export interface Violation {
  id: string;
  type: string;
  severity: "low" | "medium" | "high";
  date: string;
  resolved: boolean;
}

export interface AuditEntry {
  date: string;
  action: string;
  actor: string;
  changes: string;
}

// Documents & Legal Types
export interface DocumentsLegal {
  investorAgreement: Document;
  termsAndConditions: Document;
  privacyPolicy: Document;
  uploadedDocuments: Document[];
  amendments: Amendment[];
  digitalSignatures: DigitalSignature[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  status: "signed" | "pending" | "rejected";
  expiryDate?: string;
  url: string;
}

export interface Amendment {
  id: string;
  date: string;
  changedFields: string[];
  approvedBy: string;
}

export interface DigitalSignature {
  id: string;
  documentId: string;
  date: string;
  signedBy: string;
}

// Activity Metrics Types
export interface ActivityMetrics {
  engagementScore: number;
  averageTradeSize: number;
  tradesPerMonth: number;
  activeSessionCount: number;
  featureUsage: FeatureUsage[];
  platformTimeSpent: number;
}

export interface FeatureUsage {
  feature: string;
  usageCount: number;
  lastUsed: string;
}

// Support & Service Types
export interface SupportService {
  currentTickets: SupportTicket[];
  ticketHistory: SupportTicket[];
  slaStatus: string;
  serviceIssues: ServiceIssue[];
  escalationStatus: string;
  onboardingCompletion: number;
}

export interface SupportTicket {
  id: string;
  subject: string;
  status: "open" | "in_progress" | "resolved" | "closed";
  createdDate: string;
  resolvedDate?: string;
  priority: "low" | "medium" | "high";
}

export interface ServiceIssue {
  id: string;
  description: string;
  impact: "investor" | "platform";
  status: "active" | "resolved";
}

// Custom Fields & Tags Types
export interface CustomFieldsTags {
  tags: string[];
  internalNotes: InternalNote[];
  redFlags: RedFlag[];
  vipStatus: string;
  accountManager: string;
  customAttributes: Record<string, string>;
}

export interface InternalNote {
  author: string;
  date: string;
  content: string;
}

export interface RedFlag {
  id: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  flaggedDate: string;
  flaggedBy: string;
}

// Combined Investor Data Type
export interface InvestorData {
  profile: InvestorProfile;
  contact: Contact;
  account: Account;
  kyc: KycCompliance;
  investment: InvestmentProfile;
  portfolio: Portfolio;
  transactions: TransactionHistory;
  financial: FinancialInfo;
  walletPayment: WalletPayment;
  permissions: Permissions;
  reporting: ReportingAnalytics;
  communication: CommunicationAlerts;
  secondaryMarket: SecondaryMarketInfo;
  brokerAdvisor: BrokerAdvisorInfo;
  riskCompliance: RiskCompliance;
  documents: DocumentsLegal;
  activityMetrics: ActivityMetrics;
  support: SupportService;
  customTags: CustomFieldsTags;
}
