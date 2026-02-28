// Shared type for participants from broker/issuing-house endpoints

export interface ApiKYC {
  id: string;
  legal_name: string;
  license_id: string | null;
  regulatory_body: string;
  verification_status: "pending" | "approved" | "rejected";
  document_url: string;
  verified_at: string | null;
  document_kyc_type?: string;
}

export interface ApiParticipant {
  id: string;
  name: string;
  jurisdiction: string;
  status: "pending" | "approved" | "rejected" | "suspended" | "active";
  type: "Issuing House" | "Broker" | "Dealer";
  updated_at: string;
  created_at: string;
  member_id?: number;
  kyc?: ApiKYC;
  address?: string;
  contact_email?: string;
  contact_phone?: string;
  registration_number?: string;
  website?: string;
  country?: string; // for brokers
}
