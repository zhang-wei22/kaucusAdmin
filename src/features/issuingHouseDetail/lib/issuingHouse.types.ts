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
