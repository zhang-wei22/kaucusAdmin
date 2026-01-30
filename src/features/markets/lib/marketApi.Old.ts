/**
 * Market API Integration
 * Handles all API calls related to market management
 */

import axios from 'axios';
import type { 
  Market, 
  CreateMarketPayload, 
  UpdateMarketPayload,
  MarketListResponse 
} from '../models/market.types';

const API_BASE = '/api/markets'; // Adjust based on your API endpoint

/**
 * Fetch all markets with optional pagination
 */
export const LIST_MARKETS = async (
  page: number = 1,
  limit: number = 10
): Promise<MarketListResponse> => {
  try {
    const response = await axios.get<MarketListResponse>(
      `${API_BASE}?page=${page}&limit=${limit}`
    );
    return response.data;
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
    const response = await axios.get<Market>(`${API_BASE}/${marketId}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch market ${marketId}:`, error);
    throw error;
  }
};

/**
 * Create a new market
 */
export const CREATE_MARKET = async (
  marketData: CreateMarketPayload
): Promise<Market> => {
  try {
    const response = await axios.post<Market>(
      API_BASE,
      marketData
    );
    return response.data;
  } catch (error) {
    console.error('Failed to create market:', error);
    throw error;
  }
};

/**
 * Update an existing market
 */
export const UPDATE_MARKET = async (
  marketData: UpdateMarketPayload
): Promise<Market> => {
  try {
    const { id, ...updateData } = marketData;
    const response = await axios.put<Market>(
      `${API_BASE}/${id}`,
      updateData
    );
    return response.data;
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
    await axios.delete(`${API_BASE}/${marketId}`);
  } catch (error) {
    console.error(`Failed to delete market ${marketId}:`, error);
    throw error;
  }
};

