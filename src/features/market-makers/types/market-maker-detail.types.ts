/**
 * Market Maker Detail Types
 * Comprehensive type definitions for market maker information
 */

// Status Types
export type MMStatus = "active" | "suspended" | "inactive" | "under_review";
export type LicenseStatus = "approved" | "pending" | "expired" | "revoked";
export type PositionStatus = "active" | "paused" | "closed";

// Core Identification
export interface MMIdentification {
  id: string;
  legalName: string;
  tradingName?: string;
  mmCode: string;
  mmid: string;
  status: MMStatus;
  registrationDate: string;
  registrationType: "nasdaq" | "otc" | "foreign" | "other";
  headquarters: Address;
  operatingMarkets: string[];
  website?: string;
  logo?: string;
}

// Address
export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

// Company Information
export interface Company {
  foundedYear: number;
  employees: number;
  specializations: string[];
  geographicReach: "domestic" | "international" | "multi-jurisdictional";
  entityType: string;
  parentCompany?: string;
}

// Contact Information
export interface ContactInfo {
  primaryContact: string;
  title: string;
  email: string;
  phone: string;
  tradingDeskEmail: string;
  tradingDeskPhone: string;
  supportEmail: string;
}

// Quotations & Activity
export interface QuotationMetrics {
  activeQuotes: number;
  totalDailyVolume: number;
  quoteRefreshRate: number; // milliseconds
  lastUpdateTimestamp: string;
  activeHours: string;
  timezone: string;
}

export interface SpreadMetrics {
  averageSpread: number;
  medianSpread: number;
  minSpread: number;
  maxSpread: number;
  bestSpreads: SpreadDetail[];
  widestSpreads: SpreadDetail[];
}

export interface SpreadDetail {
  security: string;
  ticker: string;
  spread: number;
  bidPrice: number;
  askPrice: number;
}

export interface QuoteQuality {
  quotePercent: number;
  effectiveSpread: number;
  realizedSpread: number;
  priceImprovementPercent: number;
}

// Inventory & Position Management
export interface InventoryStatus {
  totalValue: number;
  byAssetClass: AssetClassInventory[];
  longPositionsValue: number;
  shortPositionsValue: number;
  inventoryConcentration: number;
  turnoverRate: number;
}

export interface AssetClassInventory {
  assetClass: string;
  value: number;
  percentOfTotal: number;
  count: number;
}

export interface Position {
  id: string;
  security: string;
  ticker: string;
  quantity: number;
  avgCost: number;
  currentPrice: number;
  totalValue: number;
  unrealizedPnL: number;
  holdingPeriod: string;
  entryTime: string;
  status: PositionStatus;
}

export interface RiskMetrics {
  averageHoldingPeriod: string;
  inventoryVariance: number;
  realizedPnL: number;
  unrealizedPnL: number;
  largestPosition: Position;
  positionAging: string;
}

// Trading Performance
export interface VolumeAnalysis {
  shareVolume24h: number;
  dollarVolume24h: number;
  tradeCount24h: number;
  averageTradeSize: number;
  largestTrade: number;
  volumeTrend7d: number;
  volumeTrend30d: number;
  peakHours: string[];
  volumeByAsset: AssetVolume[];
}

export interface AssetVolume {
  asset: string;
  volume: number;
  percentOfTotal: number;
}

export interface PricePerformance {
  executionQualityScore: number;
  priceImprovementRatio: number;
  adverseSelectionRate: number;
  directionalBias: "bullish" | "bearish" | "neutral";
  reversalStats: {
    reversalCount: number;
    reversalPercent: number;
  };
}

export interface ProfitabilityMetrics {
  grossTradingRevenue: number;
  transactionCosts: number;
  netTradingRevenue: number;
  revenuePerQuote: number;
  profitabilityByHour: HourlyProfit[];
  winRate: number;
  profitFactor: number;
}

export interface HourlyProfit {
  hour: number;
  revenue: number;
}

export interface Trading {
  volumeAnalysis: VolumeAnalysis;
  pricePerformance: PricePerformance;
  profitabilityMetrics: ProfitabilityMetrics;
}

// Market Quality Contributions
export interface LiquidityMetrics {
  averageQuoteSize: number;
  orderFulfillmentRate: number;
  quoteStability: number;
  depthContribution: number;
  liquidityScore: number;
}

export interface MarketImpact {
  quoteAcceptanceRate: number;
  marketImpact: number;
  competitionLevel: number;
  marketShare: number;
  priceDiscoveryRole: string;
}

export interface MarketQuality {
  liquidity: LiquidityMetrics;
  marketImpact: MarketImpact;
}

// Regulatory & Compliance
export interface Registration {
  secRegistered: boolean;
  secRegType?: string;
  secStatus?: string;
  finraMember: boolean;
  finraMemberType?: string;
  exchangeMemberships: string[];
  licenses: License[];
}

export interface License {
  name: string;
  jurisdiction: string;
  issuedDate: string;
  expirationDate: string;
  status: LicenseStatus;
}

export interface RegulatoryPerformance {
  auditResults: AuditResult[];
  violationsHistory: Violation[];
  finesHistory: Fine[];
  regulatoryActions: RegulatoryAction[];
  lastExaminationDate: string;
  nextExaminationDue: string;
}

export interface AuditResult {
  date: string;
  type: string;
  outcome: "passed" | "failed" | "conditional";
  findings?: string;
}

export interface Violation {
  date: string;
  description: string;
  severity: "minor" | "major" | "critical";
  resolution?: string;
}

export interface Fine {
  date: string;
  amount: number;
  reason: string;
  settled: boolean;
}

export interface RegulatoryAction {
  date: string;
  action: string;
  status: string;
  details?: string;
}

export interface ComplianceMetrics {
  quoteRuleCompliance: number;
  bestExecutionScore: number;
  orderHandlingScore: number;
  reportingCompliance: number;
}

export interface Regulatory {
  registration: Registration;
  performance: RegulatoryPerformance;
  complianceMetrics: ComplianceMetrics;
}

// Operations
export interface Infrastructure {
  tradingPlatforms: string[];
  latencyPerformance: number; // microseconds
  systemUptime: number;
  backupSystems: string[];
  orderProcessingSpeed: number; // milliseconds
  connectivity: string[];
}

export interface RiskManagement {
  hasRiskLimits: boolean;
  positionLimit?: number;
  lossLimit?: number;
  realTimeMonitoring: boolean;
  hedgingCapabilities: string[];
  stopLossAutomation: boolean;
  stressTestingCapability: boolean;
}

export interface Staffing {
  tradingTeamSize: number;
  operationsStaffSize: number;
  geographicPresence: string[];
  primaryTradingHours: string;
  keyPersonnel: KeyPerson[];
}

export interface KeyPerson {
  name: string;
  title: string;
  experience: number;
}

export interface Operations {
  infrastructure: Infrastructure;
  riskManagement: RiskManagement;
  staffing: Staffing;
}

// Financial Information
export interface FinancialCapitalization {
  allocatedCapital: number;
  availableCapital: number;
  leverageRatio: number;
  borrowingCapacity: number;
  profitability: number;
}

export interface FeeStructure {
  exchangeFees: number;
  clearingCosts: number;
  borrowingCosts: number;
  technologyCosts: number;
  operatingMargin: number;
}

export interface Financial {
  capitalization: FinancialCapitalization;
  feeStructure: FeeStructure;
}

// Competitive Metrics
export interface CompetitivePosition {
  marketShare: number;
  competitivenessRank: number;
  shareGrowth: number;
  competitiveAdvantages: string[];
  competitiveDisadvantages: string[];
}

export interface Benchmarking {
  spreadVsCompetitors: number;
  volumeVsCompetitors: number;
  executionQualityVsCompetitors: number;
  profitabilityVsCompetitors: number;
}

export interface Competitive {
  position: CompetitivePosition;
  benchmarking: Benchmarking;
}

// Communication & Support
export interface ClientRelationship {
  keyAccounts: string[];
  accountTypes: string[];
  supportChannels: string[];
  primaryAccountManager: string;
  escalationProcess: string;
}

export interface DataFeed {
  name: string;
  type: string;
  availability: "24/7" | "trading_hours" | "limited";
  reliability: number;
  historicalDataAvailable: boolean;
  historicalDataDays?: number;
  dataQuality: number;
}

export interface Communication {
  clientRelationships: ClientRelationship;
  dataFeeds: DataFeed[];
}

// Activity Log & Audit Trail
export interface Transaction {
  timestamp: string;
  type: "trade" | "quote_change" | "position_update" | "system_event";
  description: string;
  details: Record<string, unknown>;
}

export interface ActivityLog {
  recentTransactions: Transaction[];
  auditTrail: AuditTrailEntry[];
  performanceHistory: PerformanceHistoryEntry[];
}

export interface AuditTrailEntry {
  timestamp: string;
  action: string;
  user?: string;
  details: Record<string, unknown>;
}

export interface PerformanceHistoryEntry {
  date: string;
  spreads: number;
  volume: number;
  pnl: number;
  executionQuality: number;
}

// Advanced Analytics
export interface AdvancedAnalytics {
  predictiveAnalytics: PredictiveAnalytics;
  behaviorAnalysis: BehaviorAnalysis;
  customReports: CustomReport[];
}

export interface PredictiveAnalytics {
  volumePrediction: number;
  spreadPrediction: number;
  riskScore: number;
  performanceForecast: number;
}

export interface BehaviorAnalysis {
  quotingStrategy: string;
  inventoryStyle: "aggressive" | "conservative" | "neutral";
  competitionResponse: string;
  anomalies: string[];
}

export interface CustomReport {
  name: string;
  generatedDate: string;
  type: "daily" | "weekly" | "monthly";
  summary: string;
}

// Integrations
export interface Integration {
  name: string;
  type: string;
  status: "connected" | "disconnected" | "error";
  lastSync: string;
  dataPoints: number;
}

// Complete Market Maker Detail Type
export interface MarketMakerDetail {
  identification: MMIdentification;
  company: Company;
  contact: ContactInfo;
  quotations: QuotationMetrics;
  spreads: SpreadMetrics;
  quoteQuality: QuoteQuality;
  inventory: InventoryStatus;
  positions: Position[];
  riskMetrics: RiskMetrics;
  trading: Trading;
  marketQuality: MarketQuality;
  regulatory: Regulatory;
  operations: Operations;
  financial: Financial;
  competitive: Competitive;
  communication: Communication;
  activityLog: ActivityLog;
  advancedAnalytics?: AdvancedAnalytics;
  integrations?: Integration[];
}
