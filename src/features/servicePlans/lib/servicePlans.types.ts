// Payload to create a new service plan
export interface CreateServicePlanPayload {
  service_id: string;
  plan_name: string;
  fee_amount: number;
  currency: string;
  billing_cycle: "monthly" | "one_time" | "per_trade" | "yearly";
}

// Payload to update a service plan's status
export interface UpdateServicePlanStatusPayload {
  plan_id: string;
  status: boolean;
}

export interface Service {
  id: string;
  code: string;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
}

export interface Plan {
  id: string;
  service_id: string;
  member_id: number;
  plan_name: string;
  fee_amount: string;
  currency: string;
  billing_cycle: string;
  is_active: boolean;
  created_at: string;
}

export interface BrokerServicePlan {
  id: string;
  company_id: string;
  service_id: string;
  plan_id: string;
  status: "active" | "inactive" | "suspended" | "expired";
  started_at: string | null;
  expires_at: string | null;
  created_at: string;
  service: Service;
  plan: Plan;
}

export interface BrokerServicePlansResponse {
  data: BrokerServicePlan[];
  total: number;
}

// Platform Configuration Types
export interface FeeConfiguration {
  deposit_fee: string;
  maker_fee: string;
  taker_fee: string;
  trading_fee: string;
  withdrawal_fee: string;
}

export interface Branding {
  logoUrl: string;
  faviconUrl: string;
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

export interface PlatformConfiguration {
  amount_paid: string;
  branding: Branding;
  broker_id: string;
  broker_name: string;
  configuration_date: string;
  full_url: string;
  id: string;
  pages: Pages;
  services: string[];
  status: "active" | "inactive" | "suspended";
  subdomain: string;
  template: string;
  theme: Theme;
  updated_at: string;
}

export interface SubscribedService {
  id: string;
  company_id: string;
  service_id: string;
  plan_id: string;
  status: "active" | "inactive" | "suspended" | "expired";
  started_at: string | null;
  expires_at: string | null;
  created_at: string;
  plan: Plan;
}

export interface PlatformConfigResponse {
  data: {
    fee_configuration: FeeConfiguration;
    platform_configuration: PlatformConfiguration;
    services_subscribed: SubscribedService[];
  };
}

// Service Plan type (original)
export interface ServicePlan {
  id: string;
  service_id: string;
  plan_name: string;
  fee_amount: number;
  currency: string;
  billing_cycle: "monthly" | "one_time" | "per_trade" | "yearly";
  description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Full Service type including plans
export interface ServiceWithPlans {
  id: string;
  code: string;
  name: string;
  description: string;
  is_active: boolean;
  plans: ServicePlan[];
}
