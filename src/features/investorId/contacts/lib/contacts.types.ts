export interface ContactProfile {
  id: string;
  member_id: number;
  email: string;
  primary_phone: string;
  secondary_phone: string;
  timezone: string;
  office_address: string;
  state: string;
  country: string;
  preferred_contact_method: string;
  role: string;
  primary_contact_name: string;
  primary_contact_role: string;
  primary_contact_phone: string;
  primary_contact_email: string;
  created_at: string;
  updated_at: string;
}

export interface ContactProfileResponse {
  data: ContactProfile;
}
