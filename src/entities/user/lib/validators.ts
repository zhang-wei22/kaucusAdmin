/**
 * Schema Validation Utilities for All Users API Integration
 *
 * This module provides type guard functions to validate API responses
 * against the expected schema before transformation. This ensures type safety
 * and prevents runtime errors from malformed or incomplete API responses.
 */

import type { ApiUserResponse, ApiUserProfile } from "./transformers";

/**
 * Validate a single API user profile object
 *
 * Checks if the provided data matches the ApiUserProfile interface structure.
 * This is a helper function used by validateApiUserResponse.
 *
 * @param data - Unknown data to validate
 * @returns true if data is a valid ApiUserProfile, false otherwise
 */
function validateApiUserProfile(data: unknown): data is ApiUserProfile {
    if (!data || typeof data !== "object") {
        return false;
    }

    const profile = data as Record<string, unknown>;

    // Check required string fields
    const requiredStringFields = [
        "first_name",
        "last_name",
        "dob",
        "address",
        "postcode",
        "city",
        "country",
        "created_at",
        "updated_at",
    ];

    for (const field of requiredStringFields) {
        if (typeof profile[field] !== "string") {
            console.warn(
                `⚠️ Profile validation: Missing or invalid field "${field}" (expected string)`,
            );
            return false;
        }
    }

    // Check state field (enum)
    const validStates = ["verified", "pending", "rejected"];
    if (!validStates.includes(profile.state as string)) {
        console.warn(
            `⚠️ Profile validation: Invalid state "${profile.state}" (expected: verified, pending, or rejected)`,
        );
        return false;
    }

    // metadata can be null or object
    if (profile.metadata !== null && typeof profile.metadata !== "object") {
        console.warn(
            `⚠️ Profile validation: Invalid metadata (expected null or object)`,
        );
        return false;
    }

    return true;
}

/**
 * Type guard function to validate API user response
 *
 * Checks if the provided data matches the ApiUserResponse interface structure.
 * This function validates all required fields and their types before the data
 * is used in transformation logic.
 *
 * Validation checks:
 * - Required fields: email, uid, role, level, state, created_at, updated_at
 * - Field types: email and uid must be non-empty strings
 * - State must be one of: "active", "inactive", "suspended"
 * - Level must be a number
 * - Profiles must be an array (if present)
 * - Each profile in the array must be valid
 *
 * @param data - Unknown data to validate
 * @returns true if data is a valid ApiUserResponse, false otherwise
 *
 * @example
 * const response = await LIST_USERS();
 * if (validateApiUserResponse(response)) {
 *   // response is now typed as ApiUserResponse
 *   const brokerUser = transformApiResponseToBrokerUser(response);
 * } else {
 *   console.error("Invalid API response");
 * }
 */
export function validateApiUserResponse(
    data: unknown,
): data is ApiUserResponse {
    if (!data || typeof data !== "object") {
        console.warn("⚠️ API response validation: Data is not an object");
        return false;
    }

    const user = data as Record<string, unknown>;

    // Validate required string fields
    if (typeof user.email !== "string" || user.email.trim() === "") {
        console.warn(
            '⚠️ API response validation: Missing or invalid field "email" (expected non-empty string)',
        );
        return false;
    }

    if (typeof user.uid !== "string" || user.uid.trim() === "") {
        console.warn(
            '⚠️ API response validation: Missing or invalid field "uid" (expected non-empty string)',
        );
        return false;
    }

    if (typeof user.role !== "string") {
        console.warn(
            '⚠️ API response validation: Missing or invalid field "role" (expected string)',
        );
        return false;
    }

    // Validate level is a number
    if (typeof user.level !== "number") {
        console.warn(
            '⚠️ API response validation: Missing or invalid field "level" (expected number)',
        );
        return false;
    }

    // Validate state is one of the allowed values
    const validStates = ["active", "inactive", "suspended", "pending"];
    if (!validStates.includes(user.state as string)) {
        console.error(
            `❌ API response validation: Invalid state "${user.state}" (expected: active, inactive, suspended, or pending)`,
        );
        return false;
    }

    // Validate timestamps
    if (typeof user.created_at !== "string") {
        console.warn(
            '⚠️ API response validation: Missing or invalid field "created_at" (expected string)',
        );
        return false;
    }

    if (typeof user.updated_at !== "string") {
        console.warn(
            '⚠️ API response validation: Missing or invalid field "updated_at" (expected string)',
        );
        return false;
    }

    // Validate optional fields
    if (user.otp !== undefined && typeof user.otp !== "boolean") {
        console.warn(
            '⚠️ API response validation: Invalid field "otp" (expected boolean)',
        );
        return false;
    }

    if (
        user.referral_uid !== null &&
        typeof user.referral_uid !== "string"
    ) {
        console.warn(
            '⚠️ API response validation: Invalid field "referral_uid" (expected string or null)',
        );
        return false;
    }

    if (user.data !== null && typeof user.data !== "object" && typeof user.data !== "string") {
        console.warn(
            '⚠️ API response validation: Invalid field "data" (expected object, string, or null)',
        );
        return false;
    }

    if (user.username !== null && typeof user.username !== "string") {
        console.warn(
            '⚠️ API response validation: Invalid field "username" (expected string or null)',
        );
        return false;
    }

    // Validate profiles array
    if (!Array.isArray(user.profiles)) {
        console.warn(
            '⚠️ API response validation: Missing or invalid field "profiles" (expected array)',
        );
        return false;
    }

    // Validate each profile in the array
    for (let i = 0; i < user.profiles.length; i++) {
        if (!validateApiUserProfile(user.profiles[i])) {
            console.warn(
                `⚠️ API response validation: Invalid profile at index ${i}`,
            );
            return false;
        }
    }

    // Validate optional broker_platforms
    if (
        user.broker_platforms !== undefined &&
        typeof user.broker_platforms !== "object"
    ) {
        console.warn(
            '⚠️ API response validation: Invalid field "broker_platforms" (expected object)',
        );
        return false;
    }

    return true;
}

/**
 * Type guard function to validate an array of API user responses
 *
 * Validates that the provided data is an array and that each element
 * is a valid ApiUserResponse. Useful for validating the complete response
 * from the LIST_USERS endpoint.
 *
 * @param data - Unknown data to validate
 * @returns true if data is a valid ApiUserResponse array, false otherwise
 *
 * @example
 * const response = await LIST_USERS();
 * if (validateApiUserResponseArray(response)) {
 *   // response is now typed as ApiUserResponse[]
 *   const brokerUsers = transformApiResponseArrayToBrokerUsers(response);
 * } else {
 *   console.error("Invalid API response array");
 * }
 */
export function validateApiUserResponseArray(
    data: unknown,
): data is ApiUserResponse[] {
    if (!Array.isArray(data)) {
        console.warn(
            "⚠️ API response array validation: Data is not an array",
        );
        return false;
    }

    // Validate each item in the array
    for (let i = 0; i < data.length; i++) {
        if (!validateApiUserResponse(data[i])) {
            console.warn(
                `⚠️ API response array validation: Invalid item at index ${i}`,
            );
            return false;
        }
    }

    return true;
}
