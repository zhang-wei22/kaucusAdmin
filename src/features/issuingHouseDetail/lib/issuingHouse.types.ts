export interface ContactInformation {
  address: string;
  contact_email: string;
  contact_phone: string;
  website: string;
}

export interface KYC {
  approved_date: string;
  license_number: string;
  regulatory_body: string;
  verification_status: string;
}

export interface PlatformDetails {
  documents_count: number;
  issuer_name: string;
  registration_date: string;
  subdomain: string;
}

export interface RecentOffering {
  amount: string;
  id: string;
  launch_date: string;
  name: string;
  status: string;
  subscription_rate: string;
  type: string;
}

export interface Statistics {
  active_offerings: number;
  completed_offerings: number;
  success_rate: string;
  total_capital_raised: string;
  total_investors: number;
  total_offerings: number;
}

export interface ChartDataPoint {
  date: string;
  label: string;
  value: number;
}

export interface Overview {
  completed: string;
  investors: string;
  ongoing: string;
  pending: string;
  total_raised: string;
}

export interface DetailedOffering {
  currency: string;
  end_date: string;
  id: string;
  investors_count: number;
  issuer: string;
  name: string;
  raised_amount: number;
  start_date: string;
  status: string;
  target_amount: number;
  type: string;
  underwriters: string[];
}

export interface FeeConfiguration {
  advisory_fee: string;
  bond_issue_fee: string;
  ipo_commission: string;
  minimum_fee: string;
  rights_issue_fee: string;
  underwriting_fee: string
}

export interface Investors {
  email: string;
  id: string;
  kyc_status: string;
  last_activity: string;
  name: string;
  subscriptions: number;
  total_invested: number
  type: string
}

export interface IssuingHouse {
  id: string;
  name: string;
  jurisdiction?: string;
  country?: string;
  status: "pending" | "approved" | "suspended" | "active";
  license?: string;
  documents?: string;
  type?: string;
  last_activity?: string;
  // Full detail fields
  contact_information?: ContactInformation;
  kyc?: KYC;
  platform_details?: PlatformDetails;
  recent_offerings?: RecentOffering[];
  statistics?: Statistics;
  registration_number?: string;
  // New fields from API
  chart_data?: ChartDataPoint[];
  overview?: Overview;
  detailed_offerings?: DetailedOffering[];
  fee_configuration: FeeConfiguration;
  investors: Investors[]
}

export interface IssuingHouseApiResponse {
  data: IssuingHouse;
}

export interface IssuingHouseListResponse {
  data: IssuingHouse[];
}

export interface IssuingHouseQueryParams {
  page?: number;
  limit?: number;
  status?: string;
}

// features/issuingHouseDetail/lib/issuingHouseOffers.types.ts

export interface IssuingHouseOfferAPI {
  id: number;
  form_id: number;
  issuer_id: number;
  security_type: "Equity" | "Debt";
  issuer_type: string;
  market_type: "Public" | "Private";
  status: "draft" | "pending" | "approved" | "ongoing" | "completed";
  listing_reference: string;
  admission_date: string | null;
  created_at: string;
  updated_at: string;

  issuer: Issuer;
  equity: Equity;
  about: About;
  documents: Documents;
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
  min_amount: number | null;
  max_amount: number | null;
  credit_score: number | null;
  use_of_proceeds: string | null;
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

export interface Documents {
  id: number;
  security_id: number;
  certificate_of_incorporation_url: string;
  memorandum_articles_url: string;
  board_resolution_url: string;
  audited_docs_url: string;
  legal_opinion_url: string;
  due_diligence_report_url: string;
}

export interface IssuingHouseOffersResponse {
  data: IssuingHouseOfferAPI[];
  limit: number;
  page: number;
  total: number;
}
