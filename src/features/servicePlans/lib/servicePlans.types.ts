// Payload to create a new service plan
export interface CreateServicePlanPayload {
  service_id: string;      
  plan_name: string;       
  fee_amount: number;      
  currency: string;        
  billing_cycle: "monthly" | "quarterly" | "bi-annually" | "yearly"; 
}

// Payload to update a service plan's status
export interface UpdateServicePlanStatusPayload {
  plan_id: string;         
  status: string;          
}

// Service Plan type
export interface ServicePlan {
  id: string;              
  service_id: string;      
  plan_name: string;            
    fee_amount: number;      
  currency: string;        
  billing_cycle: "monthly" | "quarterly" | "bi-annually" | "yearly"; 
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
