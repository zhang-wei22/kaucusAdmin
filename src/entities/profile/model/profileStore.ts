/**
 * Profile Zustand Store
 * Manages global profile state and error handling
 */

import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import type { Profile } from "../lib/profile.types";

interface ProfileState {
  // Data
  profile: Profile | null;

  // UI State
  isLoading: boolean;
  errors: string[];

  // Actions
  setProfile(data: Profile | null): void;
  setIsLoading(loading: boolean): void;
  addError(error: string): void;
  clearErrors(): void;
  resetState(): void;
}

/**
 * Profile store using Zustand
 * Persists profile data to localStorage for offline access
 * Includes devtools middleware for debugging in browser
 */
export const useProfileStore = create<ProfileState>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        profile: null,
        isLoading: false,
        errors: [],

        // Actions
        setProfile: (data) => {
          console.log("📊 [ProfileStore] Setting profile:", data?.first_name);
          set({ profile: data });
        },

        setIsLoading: (loading) => {
          console.log("📊 [ProfileStore] Setting isLoading:", loading);
          set({ isLoading: loading });
        },

        addError: (error) => {
          console.error("📊 [ProfileStore] Adding error:", error);
          set((state) => ({
            errors: [...state.errors, error],
          }));
        },

        clearErrors: () => {
          console.log("📊 [ProfileStore] Clearing errors");
          set({ errors: [] });
        },

        resetState: () => {
          console.log("📊 [ProfileStore] Resetting state");
          set({
            profile: null,
            isLoading: false,
            errors: [],
          });
        },
      }),
      {
        name: "profile-store", // localStorage key
        partialize: (state) => ({
          profile: state.profile,
        }),
      }
    ),
    { name: "ProfileStore" }
  )
);
