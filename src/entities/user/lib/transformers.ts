/**
 * Data Transformation Utilities for All Users API Integration
 *
 * This module provides functions to transform API responses from the LIST_USERS endpoint
 * into the BrokerUser format expected by the UI layer. This separation ensures the UI
 * layer doesn't need to know about the API response structure.
 *
 * Data Flow:
 * API Response (ApiUserResponse) → Validation → Transformation → BrokerUser (UI Model)
 */

import type { BrokerUser } from "@/lib/mock-data";

/**
 * API User Profile Object
 * Nested object within API response containing user profile information
 */
export interface ApiUserProfile {
    first_name: string;
    last_name: string;
    dob: string;
    address: string;
    postcode: string;
    city: string;
    country: string;
    state: "verified" | "pending" | "rejected";
    metadata: Record<string, any> | null;
    created_at: string;
    updated_at: string;
}

/**
 * API User Response
 * Raw data structure returned from GET /admin/users endpoint
 */
export interface ApiUserResponse {
    email: string;
    uid: string;
    role: string;
    level: number;
    otp: boolean;
    state: "active" | "inactive" | "suspended" | "pending";
    referral_uid: string | null;
    data: Record<string, any> | string | null;
    username: string | null;
    profiles: ApiUserProfile[];
    created_at: string;
    updated_at: string;
    broker_platforms?: Record<string, any>;
}

/**
 * Parse the data field which may contain JSON stringified user information
 *
 * The API's data field can contain JSON stringified data like:
 * "{\"first_name\":\"Ifeanyi\",\"last_name\":\"Okwara\"}"
 *
 * @param data - The data field from API response (string, object, or null)
 * @returns Parsed object or null if parsing fails
 */
function parseDataField(data: Record<string, any> | string | null): Record<string, any> | null {
    if (!data) {
        return null;
    }

    // If data is already an object, return it
    if (typeof data === "object") {
        return data;
    }

    // If data is a string, try to parse it as JSON
    if (typeof data === "string") {
        try {
            return JSON.parse(data);
        } catch (error) {
            console.warn(`⚠️ Failed to parse data field as JSON: ${data}`);
            return null;
        }
    }

    return null;
}

/**
 * Transform a single API user response to BrokerUser format
 *
 * This function handles the mapping of all fields from the API response to the UI model,
 * including:
 * - Direct field mappings (email, uid → id)
 * - Nested field extraction (profiles[0].first_name + last_name → username)
 * - State to status mapping with enum conversion
 * - Default value generation for fields not available in API response
 * - Extraction of firstName and lastName from the data field
 *
 * @param apiUser - Raw API response object
 * @returns Transformed BrokerUser object with all required fields populated
 *
 * @example
 * const apiUser = {
 *   email: "john@example.com",
 *   uid: "uid-123",
 *   state: "active",
 *   level: 2,
 *   created_at: "2024-01-15",
 *   updated_at: "2024-01-29",
 *   data: "{\"first_name\":\"John\",\"last_name\":\"Doe\"}",
 *   profiles: [{ first_name: "John", last_name: "Doe", ... }],
 *   ...
 * };
 * const brokerUser = transformApiResponseToBrokerUser(apiUser);
 * // Result: { id: "uid-123", email: "john@example.com", firstName: "John", lastName: "Doe", username: null, ... }
 */
export function transformApiResponseToBrokerUser(
    apiUser: ApiUserResponse,
): BrokerUser {
    // Extract profile information (first profile in array)
    const profile = apiUser.profiles?.[0];

    // Parse the data field to extract firstName and lastName
    const parsedData = parseDataField(apiUser.data);

    // Priority: data field > profiles array > null
    // Only use profile data if data field doesn't have firstName/lastName
    const firstName = parsedData?.first_name || profile?.first_name || null;
    const lastName = parsedData?.last_name || profile?.last_name || null;

    // Use username as-is if available, otherwise null
    const username = apiUser.username || null;

    // Map API state to UI status
    // Converts API state values to standardized UI status values
    const statusMap: Record<string, "active" | "pending" | "suspended"> = {
        active: "active",
        inactive: "suspended",
        suspended: "suspended",
        pending: "pending",
    };

    return {
        // Direct field mappings
        id: apiUser.uid,
        uid: apiUser.uid,
        email: apiUser.email,
        firstName: firstName,
        lastName: lastName,
        username: username,
        phone: null, // Not available in API response - set to null
        status: statusMap[apiUser.state] || "pending",

        // Broker information (using defaults as not available in API)
        brokerId: "default-broker",
        brokerName: "Default Broker",

        // Generated placeholder values for fields not in API
        KaucusNumber: `NA-USR-${apiUser.uid.slice(-6)}`,
        accountNumber: `ACC-${apiUser.uid}`,

        // Balance information (using defaults as not available in API)
        balance: {
            available: 0,
            pending: 0,
            currency: "USD",
        },

        // KYC level mapping
        kycLevel: apiUser.level,

        // Timestamp mappings
        createdAt: apiUser.created_at,
        lastLogin: apiUser.updated_at,
    };
}

/**
 * Transform an array of API user responses to BrokerUser format
 *
 * Batch transformation function that applies transformApiResponseToBrokerUser
 * to each item in the array. Useful for transforming the complete API response.
 *
 * @param apiUsers - Array of raw API response objects
 * @returns Array of transformed BrokerUser objects
 *
 * @example
 * const apiUsers = await LIST_USERS();
 * const brokerUsers = transformApiResponseArrayToBrokerUsers(apiUsers);
 * // Result: BrokerUser[]
 */
export function transformApiResponseArrayToBrokerUsers(
    apiUsers: ApiUserResponse[],
): BrokerUser[] {
    return apiUsers.map(transformApiResponseToBrokerUser);
}

