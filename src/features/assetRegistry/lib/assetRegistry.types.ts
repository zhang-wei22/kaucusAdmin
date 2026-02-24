export interface AssetRegistryMarketData {
  last_price: number | null;
  market_cap: number | null;
  market_type: string | null;
  price_change_24h: number | null;
  security_type: string | null;
  volume_24h: number | null;
}

export interface AssetRegistryItem {
  created_at: string | null;
  market_data: AssetRegistryMarketData | null;
  name: string | null;
  sector: string | null;
  security_id: number;
  status: string | null;
  symbol: string | null;
}

export interface AssetRegistryListResponse {
  data: AssetRegistryItem[];
  limit: number;
  page: number;
  total: number;
}
