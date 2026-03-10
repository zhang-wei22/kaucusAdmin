export interface SecurityListItem {
  id: number;
  name: string;
  symbol: string;
  security_type: string;
  market_type: string;
  status: "approved" | "declined" | "submitted" | "pending";
  price: number;
  price_change_24h: number;
  price_change_pct: number;
  market_cap: number;
  volume: number;
  created_at: string;
}

export interface PrimaryMarketResponse {
  limit: number;
  page: number;
  total: number;
  securities: SecurityListItem[];
}
