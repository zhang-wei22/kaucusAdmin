export interface KYC {
  id: string;
  document_kyc_type: string;
  document_url: string;
  legal_name: string;
  license_id: string;
  regulatory_body: string;
  verification_status: "approved" | "pending" | "rejected";
  verified_at: string | null;
}

export interface Dealer {
  id: string;
  member_id: number;
  name: string;
  address: string;
  contact_email: string;
  contact_phone: string;
  jurisdiction: string;
  registration_number: string;
  status: "pending" | "approved" | "rejected";
  type: string;
  website: string;
  kyc: KYC;
  created_at: string;
  updated_at: string;
}

export interface DealerListResponse {
  data: Dealer[];
  limit: number;
  page: number;
  total: number;
}

export interface ContactInformation {
  address: string;
  contact_email: string;
  contact_phone: string;
  website: string;
}

export interface ThemeColors {
  accent: string;
  primary: string;
  background: string;
  foreground: string;
}

export interface ThemeLayout {
  auth: string;
  dashboard: string;
  orderBookPosition: string;
}

export interface ThemeComponents {
  cardStyle: string;
  buttonSize: string;
  borderRadius: string;
}

export interface ThemeTypography {
  scale: string;
  fontFamily: string;
}

export interface Theme {
  colors: ThemeColors;
  layout: ThemeLayout;
  components: ThemeComponents;
  typography: ThemeTypography;
}

export interface Pages {
  auth: boolean;
  about: boolean;
  landing: boolean;
  markets: boolean;
  trading: boolean;
  settings: boolean;
  portfolio: boolean;
}

export interface Branding {
  logoUrl: string;
  faviconUrl: string;
}

export interface PlatformConfig {
  id: string;
  broker_id: string;
  broker_name: string;
  subdomain: string;
  services: string[];
  template: string;
  theme: Theme;
  pages: Pages;
  branding: Branding;
  status: string;
  type: string;
  country: string;
  kyc_status: string;
  documents_count: number;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface KYCDocument {
  name: string;
  fileUrls: string[];
}

export interface KYC {
  id: string;
  business_type: string;
  document_kyc_type: string;
  document_number: string;
  document_type: string;
  document_url: string; // JSON string of KYCDocument[]
  legal_name: string;
  license_id: string;
  regulatory_body: string;
  verification_status: "approved" | "pending" | "rejected";
  verified_at: string | null;
  verified_by: string;
}

export interface DealerDetail {
  id: string;
  member_id: number;
  name: string;
  country: string;
  registration_number: string;
  status: "pending" | "approved" | "rejected";
  type: string;
  contact_information: ContactInformation;
  kyc: KYC;
  platform_config: PlatformConfig;
  created_at: string;
  updated_at: string;
}

export interface DealerDetailResponse {
  data: DealerDetail;
}

export interface Orders {
  asset: string;
  date: string;
  order_id: number;
  price: number;
  quantity: number;
  status: "completed" | "pending" | "cancelled" | "failed" | "dispute";
  total: number;
  type: "buy" | "sell";
}

export interface OrdersResponse {
  data: Orders[];
  limit: number;
  page: number;
  total: number;
}