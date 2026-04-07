export interface KYCIdentification {
  id_type: string;
  id_number: string;
  tax_id: string;
  company_reg_number: string | null;
}

export interface KYCDocument {
  name: string;
  type: string;
  url: string;
  back_url?: string;
  uploaded_at: string;
  status: "approved" | "pending" | "rejected";
}

export interface KYCDetail {
  id: string;
  member_id: number;
  level: string;
  status: "approved" | "pending" | "rejected";
  rejection_reason: string | null;
  reviewed_by: string;
  reviewed_at: string;
  identification: KYCIdentification;
  documents: KYCDocument[];
}

export interface KYCDetailResponse {
  data: KYCDetail;
}
