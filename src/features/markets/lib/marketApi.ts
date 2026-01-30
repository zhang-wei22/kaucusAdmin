/**
 * Market API Integration
 * Handles all API calls related to market management
 *
 * Uses the existing exchange ApiClient ("trade") so that
 * {{base_url}} is taken from config and auth headers are applied.
 */

import ApiClient from '@/exchange/client';
import type {
  Market,
  CreateMarketPayload,
  UpdateMarketPayload,
  MarketListResponse,
} from '../models/market.types';

/**
 * Fetch all markets with optional pagination.
 *
 * NOTE: This assumes your backend exposes /admin/markets with
 * optional pagination params. Adjust path/params as needed.
 */
export const LIST_MARKETS = async (
  page: number = 1,
  limit: number = 10,
): Promise<MarketListResponse | Market[]> => {
  try {
    const { data } = await new ApiClient('trade').get('/admin/markets', {
      page,
      limit,
    });
    return data;
  } catch (error) {
    console.error('Failed to fetch markets:', error);
    throw error;
  }
};

/**
 * Fetch a single market by ID
 */
export const GET_MARKET = async (marketId: string): Promise<Market> => {
  try {
    const { data } = await new ApiClient('trade').get(
      `/admin/markets/${marketId}`,
    );
    return data;
  } catch (error) {
    console.error(`Failed to fetch market ${marketId}:`, error);
    throw error;
  }
};

/**
 * Create a new market
 *
 * Maps CreateMarketPayload -> backend formdata:
 * - base_currency      ← marketData.baseCurrency
 * - quote_currency     ← marketData.quoteCurrency
 * - min_price          ← marketData.minPrice
 * - min_amount         ← marketData.minAmount
 * - amount_precision   ← marketData.amountPrecision
 * - price_precision    ← marketData.pricePrecision
 * - total_precision    ← marketData.totalPrecision
 * - max_price          ← marketData.maxPrice
 * - state              ← marketData.status ('enabled' | 'disabled')
 * - position           ← marketData.position
 * - type, engine_id,
 *   engine_name, data  ← optional / left blank for now
 */
export const CREATE_MARKET = async (
  marketData: CreateMarketPayload,
): Promise<Market> => {
  try {
    const formData = new FormData();

    formData.append('base_currency', marketData.baseCurrency);
    formData.append('quote_currency', marketData.quoteCurrency);
    formData.append('min_price', String(marketData.minPrice ?? ''));
    formData.append('min_amount', String(marketData.minAmount ?? ''));
    formData.append(
      'amount_precision',
      String(marketData.amountPrecision ?? 0),
    );
    formData.append(
      'price_precision',
      String(marketData.pricePrecision ?? 0),
    );
    formData.append(
      'total_precision',
      String(marketData.totalPrecision ?? 0),
    );
    formData.append('max_price', String(marketData.maxPrice ?? 0));

    // Optional / advanced fields
    formData.append('data', '');
    formData.append('state', marketData.status ?? 'enabled');
    formData.append('type', '');
    formData.append('engine_id', '');
    formData.append('position', String(marketData.position ?? 1));
    formData.append('engine_name', '');

    const { data } = await new ApiClient('trade').post(
      '/admin/markets/new',
      formData,
    );

    return data;
  } catch (error) {
    console.error('Failed to create market:', error);
    throw error;
  }
};

/**
 * Update an existing market
 *
 * This assumes a RESTful /admin/markets/:id/update or similar.
 * Adjust the path and body mapping once you confirm your backend spec.
 */
export const UPDATE_MARKET = async (
  marketData: UpdateMarketPayload,
): Promise<Market> => {
  try {
    const { id, ...rest } = marketData;

    const formData = new FormData();

    if (rest.baseCurrency) formData.append('base_currency', rest.baseCurrency);
    if (rest.quoteCurrency)
      formData.append('quote_currency', rest.quoteCurrency);
    if (typeof rest.minPrice !== 'undefined')
      formData.append('min_price', String(rest.minPrice));
    if (typeof rest.minAmount !== 'undefined')
      formData.append('min_amount', String(rest.minAmount));
    if (typeof rest.amountPrecision !== 'undefined')
      formData.append('amount_precision', String(rest.amountPrecision));
    if (typeof rest.pricePrecision !== 'undefined')
      formData.append('price_precision', String(rest.pricePrecision));
    if (typeof rest.totalPrecision !== 'undefined')
      formData.append('total_precision', String(rest.totalPrecision));
    if (typeof rest.maxPrice !== 'undefined')
      formData.append('max_price', String(rest.maxPrice));
    if (typeof rest.position !== 'undefined')
      formData.append('position', String(rest.position));
    if (rest.status) formData.append('state', rest.status);

    const { data } = await new ApiClient('trade').post(
      `/admin/markets/${id}/update`,
      formData,
    );

    return data;
  } catch (error) {
    console.error(`Failed to update market:`, error);
    throw error;
  }
};

/**
 * Delete a market
 */
export const DELETE_MARKET = async (marketId: string): Promise<void> => {
  try {
    await new ApiClient('trade').delete(`/admin/markets/${marketId}`);
  } catch (error) {
    console.error(`Failed to delete market ${marketId}:`, error);
    throw error;
  }
};

