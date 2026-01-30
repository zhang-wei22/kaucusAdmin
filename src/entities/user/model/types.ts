export interface Label {
  key: string;
  value: string;
  scope: string;
  created_at: string;
  updated_at: string;
}
export interface User {
  password: string;
  email: string;
  id?: number;
  uid?: string;
  level?: number;
  otp?: boolean;
  state?: string;
  referral_uid?: string;
  data?: string;
  csrf_token?: string;
  username?: string;
  labels?: Label[];
}

export interface UserState {
  isLoading: boolean;
  error: any | null;
  success: string | null;
  user: User | null;
}
