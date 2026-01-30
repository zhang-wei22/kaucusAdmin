// Create a new Bond (if needed in the future)
export interface CreateBondPayload {
  code: string;
  name: string;
  description: string;
}

// Update bond issuer status
export interface UpdateBondIssuerStatusPayload {
  issuer_id: string;
  is_active: boolean;
}

// Update bond status
export interface UpdateBondStatusPayload {
  bond_id: string;
  status: string;
}

// Bond Issuer
export interface BondIssuer {
  id: string;                    
  name: string;                 
  issuer_type: string;           
  registration_number?: string;   
  country: string;                
  is_active: boolean;            
  created_at?: string;            
}
// Bond
export interface Bond {
  id: string;
  code: string;
  name: string;
  description: string;
  status: string;
  issuer_id: string;
  created_at: string;
}
