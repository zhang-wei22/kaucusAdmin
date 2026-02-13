export interface ContactInformation {
  address: string;
  contact_email: string;
  contact_phone: string;
  website: string;
}

export interface PlatformDetails {
  broker_name: string;
  documents_count: number;
  registration_date: string | null;
  subdomain: string;
}

export interface KYC {
  id: string;
  company_id: string;
  legal_name: string;
  incorporation_date: string;
  business_type: string;
  license_id: string;
  regulatory_body: string;
  document_type: string;
  document_kyc_type: string;
  document_number: string;
  document_url: string;
  verification_status: string;
  verified_by: string;
  verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface BrokerInstitution {
  id: string;
  member_id?: number;
  name: string;
  country: string;
  status: "pending" | "approved" | "rejected" | "suspended";
  contact_information: ContactInformation;
  kyc: KYC;
  platform_details: PlatformDetails;
  CreatedAt: string
  UpdatedAt: string
}

export interface BrokerInstitutionApiResponse {
  data: BrokerInstitution;
}

export interface BrokerInstitutionListResponse {
  data: BrokerInstitution[];
}

export interface BrokerInstitutionQueryParams {
  page?: number;
  limit?: number;
  status?: string;
}
