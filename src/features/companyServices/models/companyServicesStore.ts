import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";
import type { CompanyService } from "../lib/companyServices.types";

interface CompanyServiceState {
  services: CompanyService[];
  isLoading: boolean;
  errors: string[];

  setServices: (services: CompanyService[]) => void;
  addService: (service: CompanyService) => void;
  updateService: (
    company_id: string,
    service_id: string,
    updates: Partial<CompanyService>
  ) => void;
  removeService: (company_id: string, service_id: string) => void;
  clearServices: () => void;

  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
}

export const useCompanyServiceStore = create<CompanyServiceState>()(
  devtools(
    persist(
      (set) => ({
        services: [],
        isLoading: false,
        errors: [],

        setServices: (services) =>
          set({ services }, false, "companyService/setServices"),

        addService: (service) =>
          set(
            (state) => ({ services: [...state.services, service] }),
            false,
            "companyService/addService"
          ),

        updateService: (company_id, service_id, updates) =>
          set(
            (state) => ({
              services: state.services.map((s) =>
                s.company_id === company_id && s.service_id === service_id
                  ? { ...s, ...updates }
                  : s
              ),
            }),
            false,
            "companyService/updateService"
          ),

        removeService: (company_id, service_id) =>
          set(
            (state) => ({
              services: state.services.filter(
                (s) =>
                  !(
                    s.company_id === company_id &&
                    s.service_id === service_id
                  )
              ),
            }),
            false,
            "companyService/removeService"
          ),

        clearServices: () =>
          set({ services: [] }, false, "companyService/clearServices"),

        setLoading: (loading) =>
          set({ isLoading: loading }, false, "companyService/setLoading"),

        addError: (error) =>
          set(
            (state) => ({ errors: [...state.errors, error] }),
            false,
            "companyService/addError"
          ),

        clearErrors: () =>
          set({ errors: [] }, false, "companyService/clearErrors"),
      }),
      {
        name: "contix-company-services-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          services: state.services,
        }),
      }
    )
  )
);
