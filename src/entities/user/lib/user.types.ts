/**
 * Label represents a verification status for a user attribute
 */
export interface Label {
  key: "email" | "phone" | "profile" | string;
  value: "verified" | "pending" | "rejected" | string;
  scope: "private" | "public" | string;
  description: string | null;
  created_at: string; // ISO 8601 datetime
  updated_at: string; // ISO 8601 datetime
}

/**
 * Document represents an uploaded document by the user
 */
export interface Document {
  id: string;
  type: string;
  status: "verified" | "pending" | "rejected";
  created_at: string;
  updated_at: string;
}

/**
 * User represents a complete user profile from the backend
 * 
 * This is the extended response from GET /users/:uid endpoint
 */
export interface User {
  // Core authentication info
  email: string;
  uid: string;
  role: "superadmin" | "admin" | "member" | "broker" | string;
  level: number; // 1-5 representing permission level
  
  // Security & verification
  otp: boolean; // Two-factor authentication enabled
  state: "active" | "pending" | "inactive" | "suspended" | string;
  
  // User details
  username: string | null;
  phone: string | null;
  referral_uid: string | null;
  data: unknown | null; // Custom user data, structure varies
  
  // Verification & compliance
  labels: Label[]; // Email, phone, profile verification status
  profiles: unknown[]; // KYC profiles or business profiles
  documents: Document[]; // Uploaded documents
  data_storages: unknown[]; // Storage references
  comments: unknown[]; // Internal notes/comments
  
  // Timestamps
  created_at: string; // ISO 8601 datetime
  updated_at: string; // ISO 8601 datetime
}

/**
 * Parameters for fetching a user by UID
 */
export interface GetUserByUidParams {
  uid: string;
}
