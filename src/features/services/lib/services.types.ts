
export interface CreateServicePayload {
  code: string;
  name: string;
  description: string;
}

export interface Service {
  id: string;
  code: string;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
}


export interface UpdateServicePayload {
  code: string;
  is_active: boolean;
}
