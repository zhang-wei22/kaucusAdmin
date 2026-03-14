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

// Preference Categories - API Response Types
export interface PreferenceOption {
  id: number;
  name: string;
}

export interface PreferenceCategory {
  id: number;
  name: string;
  options: PreferenceOption[];
}

export type PreferencesResponse = PreferenceCategory[];

// Preference Option CRUD Types
export interface CreateOptionPayload {
  category_id: number;
  name: string;
}

export interface UpdateOptionPayload {
  name: string;
}
