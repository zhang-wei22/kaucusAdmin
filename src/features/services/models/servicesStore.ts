import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";
import type { Service } from "../lib/services.types";

interface ServiceState {
  services: Service[];
  isLoading: boolean;
  errors: string[];

  // ────────────────────── Actions ──────────────────────
  setServices: (services: Service[]) => void;
  addService: (service: Service) => void;
  updateServiceStatus: (code: string, status: boolean) => void; // update is_active
  removeService: (code: string) => void;

  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
}

export const useServiceStore = create<ServiceState>()(
  devtools(
    persist(
      (set, get) => ({
        services: [],
        isLoading: false,
        errors: [],

        setServices: (services) => set({ services }, false, "services/setServices"),

        addService: (service) =>
          set(
            (state) => ({ services: [...state.services, service] }),
            false,
            "services/addService"
          ),

        updateServiceStatus: (code, status) =>
          set(
            (state) => ({
              services: state.services.map((s) =>
                s.code === code ? { ...s, is_active: status } : s
              ),
            }),
            false,
            "services/updateServiceStatus"
          ),

        removeService: (code) =>
          set(
            (state) => ({
              services: state.services.filter((s) => s.code !== code),
            }),
            false,
            "services/removeService"
          ),

        setLoading: (loading) => set({ isLoading: loading }, false, "services/setLoading"),

        addError: (error) =>
          set((state) => ({ errors: [...state.errors, error] }), false, "services/addError"),

        clearErrors: () => set({ errors: [] }, false, "services/clearErrors"),
      }),
      {
        name: "contix-services-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ services: state.services }),
      }
    )
  )
);
