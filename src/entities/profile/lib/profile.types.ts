/**
 * Profile entity type definitions
 * Matches API response structure from GET /resource/profiles/me
 */

export interface Profile {
  first_name: string;
  last_name: string;
  dob: string;
  address: string;
  postcode: string;
  city: string;
  country: string;
  state: string;
  metadata: Record<string, any> | null;
  created_at: string;
  updated_at: string;
}

export interface GetMyProfileParams {
  // No parameters needed for /me endpoint
}
