export interface SecurityListItem {
  id: number;
  name: string;
  symbol: string;
  security_type: string;
  market_type: string;
  status: "approved" | "declined" | "submitted" | "pending";
  price: number;
  price_change_24h: number;
  price_change_pct: number;
  market_cap: number;
  volume: number;
  created_at: string;
}

export interface PrimaryMarketResponse {
  limit: number;
  page: number;
  total: number;
  securities: SecurityListItem[];
}

type TimeInterval =
  | "1m"
  | "5m"
  | "10m"
  | "15m"
  | "30m"
  | "1h"
  | "4h"
  | "1d"
  | "1w";

export type ChartData = Record<TimeInterval, unknown[]>;

// Market Data
export interface MarketDataIssuer {
  id: number;
  form_id: number;
  member_id: number;
  legal_name: string;
  brand_name: string;
  country_of_incorporation: string;
  date_of_incorporation: string | null;
  registration_number: string;
  logo_url: string;
  registered_address: string;
  sector: string;
  brief_description: string;
  website: string;
  created_at: string;
  updated_at: string;
}

export interface MarketDataSecurity {
  id: number;
  form_id: number;
  issuer_id: number;
  security_type: string;
  issuer_type: string;
  status: string;
  code: string;
  symbol: string;
  listing_reference: string;
  admission_date: string | null;
  created_at: string;
  updated_at: string;
  issuer: MarketDataIssuer;
  is_secondary_market_enable: boolean | null;
}

export interface MarketData {
  id: number;
  security_id: number;
  issuer_member_id: number;
  symbol: string;
  security_type: string;
  market_type: string;
  last_price: number;
  previous_close: number;
  open_24h: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_pct: number;
  all_time_high: number;
  volume_24h: number;
  volume_24h_notional: number;
  total_trades_24h: number;
  circulating_supply: number;
  market_cap: number;
  listing_price: number;
  last_trade_at: string | null;
  created_at: string;
  updated_at: string;
  security: MarketDataSecurity;
}

// Issuer
export interface Issuer {
  id: number;
  form_id: number;
  member_id: number;
  legal_name: string;
  brand_name: string;
  country_of_incorporation: string;
  date_of_incorporation: string | null;
  registration_number: string;
  logo_url: string;
  registered_address: string;
  sector: string;
  brief_description: string;
  website: string;
  created_at: string;
  updated_at: string;
}

// Equity
export interface Valuation {
  id: number;
  equity_security_id: number;
  pre_money_valuation: number;
  post_money_valuation: number;
  latest_valuation_date: string;
  valuation_basis: string;
  valuation_basis_other: string;
}

export interface CapitalizationTableEntry {
  id: number;
  equity_security_id: number;
  shareholder_name: string;
  shares_prefund: number;
  percentage_prefund: number;
  shares_postfund: number;
  percentage_postfund: number;
}

export interface InvestorEligibility {
  id: number;
  equity_security_id: number;
  investor_type: string;
}

export interface Equity {
  id: number;
  security_id: number;
  equity_type: string;
  total_authorised_shares: number;
  total_outstanding_shares: number;
  total_issued_shares: number;
  shares_to_be_listed: number;
  voting_right: boolean;
  dividend_right: boolean;
  transfer_restriction: boolean;
  is_secondary_market: boolean;
  raise_amount: number;
  price: number;
  min_amount: number;
  max_amount: number;
  credit_score: number | null;
  use_of_proceeds: string;
  valuation: Valuation;
  capitalization_table: CapitalizationTableEntry[];
  investor_eligibility: InvestorEligibility[];
}

// Bond
export interface Bond {
  id: string;
  security_id: number;
  issuer_id: number;
  issuer_member_id: number;
  banner_url: string | null;
  bond_type_id: number | null;
  coupon_type_id: number | null;
  symbol: string;
  name: string;
  bond_type: string | null;
  face_value: number;
  currency: string;
  coupon_rate: number | null;
  coupon_frequency: string | null;
  start_time: string;
  end_time: string;
  issue_date: string | null;
  min_amount: number;
  maturity_date: string | null;
  total_supply: number;
  is_secondary_market_enable: boolean;
  is_convertible: boolean;
  is_callable: boolean;
  is_puttable: boolean;
  is_tax_exempt: boolean;
  status: string;
  created_at: string;
}

// IEO
export interface IEO {
  id: number;
  security_id: number;
  currency_id: string;
  main_payment_currency: string;
  price: string;
  min_amount: string;
  origin_quantity: string;
  executed_quantity: string;
  limit_per_user: string;
  state: string;
  start_time: string;
  end_time: string;
  data: string;
  banner_url: string;
  created_at: string;
  updated_at: string;
}

// About
export interface About {
  id: number;
  security_id: number;
  title: string;
  sub_title: string;
  description: string;
  key_highlights: string; // JSON string of string[]
  created_at: string;
  updated_at: string;
}

// Audit
export interface Audit {
  id: number;
  security_id: number;
  has_financial_audit: boolean;
  years_covered: number | null;
  auditor_name: string | null;
  audited_docs_url: string | null;
}

// Documents
export interface SecurityDocuments {
  id: number;
  security_id: number;
  certificate_of_incorporation_url: string;
  memorandum_articles_url: string;
  board_resolution_url: string;
  audited_docs_url: string;
  legal_opinion_url: string;
  due_diligence_report_url: string;
  credit_rating_letter_url: string;
}

// Legal
export interface Legal {
  id: number;
  security_id: number;
  has_shareholders_agreement: boolean;
  shareholders_agreement_url: string;
  pending_litigation: boolean;
  regulatory_sanction: boolean;
  kyc_completed: boolean;
}

// Declaration
export interface Declaration {
  id: number;
  security_id: number;
  declaration_accepted: boolean;
  declared_at: string;
}

// Board & Management
export interface BoardMember {
  id: number;
  security_id: number;
  name: string;
  picture_url: string;
  role: string;
  nationality: string;
  appointment_date: string | null;
}

export interface ManagementMember {
  id: number;
  security_id: number;
  name: string;
  picture_url: string;
  position: string;
  experience: string;
  appointment_date: string | null;
}

// Security
export interface Security {
  id: number;
  form_id: number;
  issuer_id: number;
  security_type: string;
  issuer_type: string;
  market_type: string;
  offering_type: string;
  status: string;
  code: string;
  symbol: string;
  listing_reference: string;
  admission_date: string | null;
  created_at: string;
  updated_at: string;
  issuer: Issuer;
  equity: Equity;
  bond: Bond;
  is_secondary_market_enable: boolean;
  ieo: IEO;
  about: About;
  audit: Audit;
  documents: SecurityDocuments;
  legal: Legal;
  declarations: Declaration[];
  boards: BoardMember[];
  management: ManagementMember[];
}

// Top-level response
export interface SecurityDetailResponse {
  chart_data: ChartData;
  market_data: MarketData;
  security: Security;
}

// Order Book Types
export interface OrderBookLevel {
  price: number;
  quantity: number;
  total: number;
  orders: number;
}

export interface OrderBook {
  symbol: string;
  timestamp: string;
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  spread: number;
  spreadPercentage: number;
  lastPrice: number;
}

export interface OrderBookSnapshot {
  bid: OrderBookLevel[];
  ask: OrderBookLevel[];
}

export interface RecentActivity {
  id: string;
  icon: string;
  title: string;
  description: string;
  time: string;
}

export type OrderBookEntry = [price: string, quantity: string];

export interface OrderBookResponse {
  asks: OrderBookEntry[];
  bids: OrderBookEntry[];
  sequence: number;
}