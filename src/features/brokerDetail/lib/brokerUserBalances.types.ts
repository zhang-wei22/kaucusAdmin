/**
 * Broker User Balances API Response Types
 * Endpoint: https://www.cubegroup.io/api/v2/finex/admin/broker/user/balances/{uid}
 */

export interface Balance {
  member_id: number;
  currency_id: string;
  balance: string; // numeric string
  trustee: string; // UUID
  locked: string; // numeric string
  type: "fiat" | "crypto";
  created_at: string;
  updated_at: string;
}

export interface BrokerUserBalancesResponse {
  balances: Balance[];
  broker: string; // UUID
  meta: {
    limit: number;
    page: number;
    total: number;
    totalPages: number;
  };
}

export interface TransformedBalance {
  available: number;
  locked: number;
  balance: number; // total of available + locked
  value: number; // in naira
  currency: string;
  type: "fiat" | "crypto";
}

export interface UserBalancesData {
  balances: TransformedBalance[];
  total: number; // sum of all balance values
  hasBalances: boolean;
}
