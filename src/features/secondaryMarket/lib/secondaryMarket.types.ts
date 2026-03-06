/* eslint-disable @typescript-eslint/no-explicit-any */
export interface SecondaryMarketResponse {
  limit: number;
  page: number;
  securities: SecurityWrapper[];
  summary: Summary;
  total: number;
}

export interface SecurityWrapper {
  bond_status: string;
  market_data: MarketData;
  security: Security;
}

export interface MarketData {
  high_24h: number;
  last_price: number;
  low_24h: number;
  price_change_pct: number;
  total_trades_24h: number;
  volume_24h: number;
}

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
  debt: Debt;
  bond: Bond;
  about: About;
  audit: Audit;
  documents: Documents;
  legal: Legal;
  declarations: Declaration[];
  boards: Board[];
  management: Management[];
}

export interface Issuer {
  id: number;
  form_id: number;
  member_id: number;
  legal_name: string;
  brand_name: string;
  country_of_incorporation: string;
  date_of_incorporation: string;
  registration_number: string;
  logo_url: string;
  registered_address: string;
  sector: string;
  brief_description: string;
  website: string;
  created_at: string;
  updated_at: string;
}

export interface Debt {
  id: number;
  security_id: number;
  debt_type: string;
  coupon_type: string;
  percentage_discount: number | null;
  coupon_rate: number | null;
  duration_type: string | null;
  floating_reference_rate: number | null;
  index_reference_rate: number | null;
  debt_amount: number;
  total_par: number;
  maturity_date: string;
  is_callable: boolean;
  is_convertible: boolean;
  is_secondary_market: boolean;
  has_underwriter: boolean;
  credit_score: string;
}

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
  maturity_date: string;
  total_supply: number;
  is_secondary_market_enable: boolean;
  is_convertible: boolean;
  is_callable: boolean;
  is_puttable: boolean;
  is_tax_exempt: boolean;
  status: string;
  created_at: string;
}

export interface About {
  id: number;
  security_id: number;
  title: string;
  sub_title: string;
  description: string;
  key_highlights: string;
  created_at: string;
  updated_at: string;
}

export interface Audit {
  id: number;
  security_id: number;
  has_financial_audit: boolean;
  years_covered: number;
  auditor_name: string;
  audited_docs_url: string;
}

export interface Documents {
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

export interface Legal {
  id: number;
  security_id: number;
  has_shareholders_agreement: boolean;
  shareholders_agreement_url: string;
  pending_litigation: boolean;
  regulatory_sanction: boolean;
  kyc_completed: boolean;
}

export interface Declaration {
  id: number;
  security_id: number;
  declaration_accepted: boolean;
  declared_at: string;
}

export interface Board {
  id: number;
  security_id: number;
  name: string;
  picture_url: string;
  role: string;
  nationality: string;
  appointment_date: string;
}

export interface Management {
  id: number;
  security_id: number;
  name: string;
  picture_url: string;
  position: string;
  experience: string;
  appointment_date: string | null;
}

export interface Summary {
  active_markets: number;
  total_pairs: number;
  total_trades_24h: number;
  total_volume_24h: number;
}

export interface DetailedMarketData {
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
  security?: {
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
    issuer?: Issuer;
  };
}

export interface ChartData {
  "1m": any[];
  "5m": any[];
  "10m": any[];
  "15m": any[];
  "30m": any[];
  "1h": any[];
  "4h": any[];
  "1d": any[];
  "1w": any[];
}

export interface SecurityDetailResponse {
  chart_data: ChartData;
  market_data: DetailedMarketData;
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

export interface NullableString {
  String: string;
  Valid: boolean;
}

export interface Investor {
  id: number;
  uid: string;
  email: string;
  level: number;
  role: string;
  group: string;
  state: string;
  referral_uid: NullableString;
  broker: NullableString;
  username: NullableString;
  created_at: string;
  updated_at: string;
}

export interface InvestorListResponse {
  investors: Investor[];
  limit: number;
  page: number;
  total: number;
}
