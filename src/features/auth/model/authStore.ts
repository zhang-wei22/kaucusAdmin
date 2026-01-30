// features/auth/model/authStore.ts
import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";
// import type { AuthPayload } from "./types"; // ← define here or in shared/types

export interface AuthPayload {
  email: string;
  uid: string;
  role: string; // e.g. "superadmin", "admin", "user", etc.
  level: number;
  otp: boolean;
  state: string; // e.g. "active", "inactive", "suspended"
  referral_uid: string | null;
  csrf_token: string;
  data: unknown | null; // adjust to more specific type if you know the shape later
  username: string | null;
  labels: Label[];
  phone: string | null;
  profiles: unknown[]; // adjust if you later know the shape
  data_storages: unknown[]; // adjust if you later know the shape
  created_at: string; // ISO 8601 datetime string
  updated_at: string; // ISO 8601 datetime string
}

export interface Label {
  key: string; // e.g. "email", "phone", "profile"
  value: string; // e.g. "verified", "pending", "rejected"
  scope: string; // e.g. "private", "public"
  created_at: string;
  updated_at: string;
}
interface AuthState {
  user: AuthPayload | null;
  csrfToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  loginSuccess: (data: AuthPayload) => void;
  logout: () => void;
  setError: (error: string | null) => void;
  setLoading: (isLoading: boolean) => void;
}
// Optional: nicer action names in devtools
const devtoolsOptions = {
  name: "Kaucus Auth Store", // shows nicely in the dropdown
  //   enabled: process.env.NODE_ENV === "development", // disable in prod
  enabled: true,
};
export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        csrfToken: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,

        loginSuccess: (data) =>
          set({
            user: data,
            csrfToken: data.csrf_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          }),

        logout: () =>
          set({
            user: null,
            csrfToken: null,
            isAuthenticated: false,
            error: null,
          }),

        setError: (error) => set({ error, isLoading: false }),
        setLoading: (isLoading) => set({ isLoading }),
      }),
      {
        name: "kaucus-auth", // unique key in localStorage
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          user: state.user,
          csrfToken: state.csrfToken,
          isAuthenticated: state.isAuthenticated,
        }),
        version: 1, // change when shape changes → add migrate fn
      }
    ),
    devtoolsOptions
  )
);
