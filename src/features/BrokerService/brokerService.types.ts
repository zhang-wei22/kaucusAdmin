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
