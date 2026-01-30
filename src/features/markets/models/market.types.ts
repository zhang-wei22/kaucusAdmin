/**
 * Market Type Definitions
 * Defines the structure and interfaces for market data
 */

export interface Market {
  id: string;
  marketName: string;
  baseCurrency: string;
  quoteCurrency: string;
  minPrice: number;
  maxPrice: number;
  minAmount: number;
  pricePrecision: number;
  amountPrecision: number;
  totalPrecision: number;
  position: number;
  status: 'enabled' | 'disabled';
  createdAt: string;
  updatedAt?: string;
}

export interface CreateMarketPayload {
  marketName: string;
  baseCurrency: string;
  quoteCurrency: string;
  minPrice: number;
  maxPrice: number;
  minAmount: number;
  pricePrecision: number;
  amountPrecision: number;
  totalPrecision: number;
  position: number;
  status: 'enabled' | 'disabled';
}

export interface UpdateMarketPayload extends Partial<CreateMarketPayload> {
  id: string;
}

export interface MarketListResponse {
  data: Market[];
  total: number;
  page: number;
  limit: number;
}
