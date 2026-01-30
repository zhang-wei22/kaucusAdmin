export interface EnableCompanyServicePayload {
  company_id: string;
  service_id: string;
  // plan_id: string;
  // duration_days: number;
}

export interface CompanyService {
  company_service: {
    id: string;
    status: string;
    started_at: string;
    expires_at: string;
  };
  service: {
    id: string;
    name: string;
    code: string;
    description: string;
    is_active: boolean;
  };
  company: {
    id: string;
    name: string;
    website: string;
  };
  plan: {
    id: string;
    currency: string;
    plan_name: string;
    fee_amount: number;
    billing_cycle: string;
  };
}
