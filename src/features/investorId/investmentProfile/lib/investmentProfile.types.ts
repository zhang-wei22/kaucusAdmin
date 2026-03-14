export interface InvestmentProfileResponse {
  id: number;
  user_id: number;
  experience_level: string;
  risk_tolerance_level: string;
  minimum_investment: number;
  maximum_investment_exposure: number;
  investment_objectives: string[];
  preferred_asset_classes: string[];
  investment_strategy: string[];
  sector_preferences: string[];
  geographic_preferences: string[];
  created_at: string;
  updated_at: string;
}
