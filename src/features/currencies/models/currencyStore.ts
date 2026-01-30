// features/currencies/model/currencyStore.ts
import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";

export interface Currency {
  code: string; // e.g. "BTC", "NGN", "USDT"
  name: string; // e.g. "Bitcoin", "Nigerian Naira"
  precision: number; // decimal places (usually 8 for crypto, 2 for fiat)
  price?: number | string; // current price (often in USD)
  status: "enabled" | "disabled" | "hidden";
  icon_url?: string;
  description?: string;
  homepage?: string;
  type?: "coin" | "token" | "fiat";
  position?: number; // sort order in UI
  base_factor?: number; // for subunit conversion (e.g. satoshis = 1e8)
  subunits?: number; // legacy / alternative name for base_factor
  // optional – added by backend or your app
  id?: number | string;
  created_at?: string;
  updated_at?: string;
}

interface CurrencyState {
  currencies: Currency[];
  isLoading: boolean;
  errors: string[];

  // Core actions
  setCurrencies: (currencies: Currency[]) => void;
  addCurrency: (currency: Currency) => void;
  updateCurrency: (code: string, updates: Partial<Currency>) => void;
  removeCurrency: (code: string) => void;

  // UI / request state
  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;

  // Selectors / helpers
  getByCode: (code: string) => Currency | undefined;
  getEnabledCurrencies: () => Currency[];
  getVisibleCurrencies: () => Currency[];
  getSortedByPosition: () => Currency[];
}

const devtoolsOptions = {
  name: "Currency Store",
  enabled: typeof window !== 'undefined' && (window as any).__DEV__ === true,
};

export const useCurrencyStore = create<CurrencyState>()(
  devtools(
    persist(
      (set, get) => ({
        currencies: [],
        isLoading: false, 
        errors: [],

        // ────────────────────── Actions ──────────────────────
        setCurrencies: (currencies) =>
          set({ currencies }, false, "currencies/setCurrencies"),

        addCurrency: (currency) =>
          set(
            (state) => ({
              currencies: [...state.currencies, currency],
            }),
            false,
            "currencies/addCurrency"
          ),

        updateCurrency: (code, updates) =>
          set(
            (state) => ({
              currencies: state.currencies.map((c) =>
                c.code.toUpperCase() === code.toUpperCase()
                  ? { ...c, ...updates }
                  : c
              ),
            }),
            false,
            "currencies/updateCurrency"
          ),

        removeCurrency: (code) =>
          set(
            (state) => ({
              currencies: state.currencies.filter(
                (c) => c.code.toUpperCase() !== code.toUpperCase()
              ),
            }),
            false,
            "currencies/removeCurrency"
          ),

        setLoading: (isLoading) =>
          set({ isLoading }, false, "currencies/setLoading"),

        addError: (error) =>
          set(
            (state) => ({ errors: [...state.errors, error] }),
            false,
            "currencies/addError"
          ),

        clearErrors: () => set({ errors: [] }, false, "currencies/clearErrors"),

        // ────────────────────── Selectors / Helpers ──────────────────────
        getByCode: (code) =>
          get().currencies.find(
            (c) => c.code.toUpperCase() === code.toUpperCase()
          ),

        getEnabledCurrencies: () =>
          get().currencies.filter((c) => c.status === "enabled"),

        getVisibleCurrencies: () =>
          get().currencies.filter((c) => c.status !== "hidden"),

        getSortedByPosition: () =>
          [...get().currencies].sort((a, b) => {
            const posA = a.position ?? 9999;
            const posB = b.position ?? 9999;
            return posA - posB;
          }),
      }),
      {
        name: "contix-currencies-storage", // unique key in localStorage
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          currencies: state.currencies,
          // You usually **do NOT** persist isLoading & errors
        }),
        version: 1,
        // Optional: migrate old data if schema changes in future
        migrate: (persistedState, version) => {
          if (version === 0) {
            // example migration logic if needed later
            return persistedState as CurrencyState;
          }
          return persistedState as CurrencyState;
        },
      }
    ),
    devtoolsOptions
  )
);
