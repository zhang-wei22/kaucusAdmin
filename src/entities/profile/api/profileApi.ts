/**
 * Profile API functions
 * Handles all profile-related API calls to /resource/profiles endpoint
 */

import ApiClient from "@/exchange/client";
import { useProfileStore } from "@/entities/profile/model/profileStore";
import type { Profile, GetMyProfileParams } from "../lib/profile.types";

/**
 * Fetch current authenticated user's profile
 *
 * Endpoint: GET /auth/profiles/me
 * Service: auth (maps to /api/v2/auth/)
 *
 * @param _params - Unused, required for consistency with API pattern
 * @returns Profile object on success, null on failure
 *
 * @example
 * const profile = await GET_MY_PROFILE({});
 * if (profile) {
 *   console.log(profile.first_name, profile.last_name);
 * }
 */
export const GET_MY_PROFILE = async (
    _params: GetMyProfileParams
): Promise<Profile | null> => {
    try {
        console.log(`📡 Fetching current user's profile`);

        // ✅ Call API with correct endpoint
        // IMPORTANT: Use ApiClient("auth") which adds /auth prefix
        // Endpoint becomes: /api/v2/auth/profiles/me
        const { data: res } = await new ApiClient("auth").get(
            `/resource/profiles/me`
        );

        // ✅ Handle array response - API returns an array of profiles
        // Extract the first element if it's an array
        const profileData = Array.isArray(res) ? res[0] : res;

        // ✅ Validate response
        if (!profileData || typeof profileData !== "object") {
            const error = "Invalid response from server";
            useProfileStore.getState().addError(error);
            console.error("❌ " + error);
            return null;
        }

        // ✅ Validate required fields
        if (!profileData.first_name || !profileData.last_name) {
            const error = "Response missing required profile fields";
            useProfileStore.getState().addError(error);
            console.error("❌ " + error, profileData);
            return null;
        }

        // ✅ Success - return typed Profile object
        console.log("✅ Profile fetched successfully:", {
            name: `${profileData.first_name} ${profileData.last_name}`,
            country: profileData.country,
            state: profileData.state,
            created_at: profileData.created_at,
        });

        return profileData as Profile;
    } catch (error: any) {
        // Extract meaningful error message
        const errorMessage =
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            "Failed to fetch profile";

        // Dispatch to store for global error handling
        useProfileStore.getState().addError(errorMessage);

        // Log detailed error for debugging
        console.error("❌ Failed to fetch profile:", {
            status: error.response?.status,
            statusText: error.response?.statusText,
            message: errorMessage,
        });

        return null;
    }
};
