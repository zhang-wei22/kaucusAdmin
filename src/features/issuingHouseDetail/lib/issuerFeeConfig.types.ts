export interface FeeConfiguration {
  configured: boolean;
  message: string;
}

export interface IssuerFeeConfig {
  company_id: string;
  contact_email: string;
  contact_phone: string;
  country: string;
  created_at: string;
  fee_configuration: FeeConfiguration;
  member_id: number;
  name: string;
  registration_number: string;
  status: string;
  website: string;
}

export interface IssuerFeeConfigListResponse {
  data: IssuerFeeConfig[];
  total: number;
}

export interface IssuerFeeConfigResponse {
  data: IssuerFeeConfig;
}

export interface IssuerFeeConfigQueryParams {
  page?: number;
  limit?: number;
  status?: string;
}
