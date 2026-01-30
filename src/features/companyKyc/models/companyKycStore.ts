import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";

interface CompanyKyc {
  id: string;
  companyName?: string;
  status?: string;
}

interface CompanyKycState {
  kycs: CompanyKyc[];
  isLoading: boolean;
  errors: string[];

  // ────────────────────── Actions ──────────────────────
  setKycs: (kycs: CompanyKyc[]) => void;
  updateKycStatus: (id: string, status: string) => void;
  removeKyc: (id: string) => void;

  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
}

export const useCompanyKycStore = create<CompanyKycState>()(
  devtools(
    persist(
      (set) => ({
        kycs: [],
        isLoading: false,
        errors: [],

        setKycs: (kycs) =>
          set({ kycs }, false, "companyKyc/setKycs"),

        updateKycStatus: (id, status) =>
          set(
            (state) => ({
              kycs: state.kycs.map((k) =>
                k.id === id ? { ...k, status } : k
              ),
            }),
            false,
            "companyKyc/updateKycStatus"
          ),

        removeKyc: (id) =>
          set(
            (state) => ({
              kycs: state.kycs.filter((k) => k.id !== id),
            }),
            false,
            "companyKyc/removeKyc"
          ),

        setLoading: (loading) =>
          set({ isLoading: loading }, false, "companyKyc/setLoading"),

        addError: (error) =>
          set(
            (state) => ({ errors: [...state.errors, error] }),
            false,
            "companyKyc/addError"
          ),

        clearErrors: () =>
          set({ errors: [] }, false, "companyKyc/clearErrors"),
      }),
      {
        name: "contix-company-kyc-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ kycs: state.kycs }),
      }
    )
  )
);
