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
