/**
 * Broker Users API Response Types
 * Endpoint: https://www.cubegroup.io/api/v2/auth/resource/users/broker
 */

export interface BrokerUserData {
  first_name: string;
  last_name: string;
  [key: string]: string | number | boolean | null | undefined;
}

export interface BrokerUser {
  email: string;
  uid: string;
  role: string;
  level: number;
  otp: boolean;
  state: "pending" | "active" | "suspended" | "inactive";
  referral_uid: string | null;
  data: string; // JSON string containing first_name, last_name
  username: string;
  labels: Record<string, unknown>[];
  phone: string | null;
  profiles: Record<string, unknown>[];
  data_storages: Record<string, unknown>[];
  created_at: string;
  updated_at: string;
}

// Transformed type for UI consumption
export interface TransformedBrokerUser {
  id: string; // uid
  uid: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  username: string | null;
  phone: string | null;
  status: "active" | "pending" | "suspended" | "inactive";
  role: string;
  level: number;
  kycLevel: number; // mapped from level
  KaucusNumber: string; // N/A for now
  accountNumber: string; // N/A for now
  balance: {
    available: number;
    pending: number;
    currency: string;
  };
  createdAt: string;
  updatedAt: string;
  lastLogin: string; // same as updatedAt for API data
  brokerId: string; // passed from parent
  brokerName: string; // passed from parent
}
