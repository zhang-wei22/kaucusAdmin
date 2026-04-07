interface DealerFinancialApiBalance {
  available_balance: string;
  currency_name: string;
  currency_type: string;
  interest: string;
  locked_balance: string;
  total_balance: string;
}

interface DealerFinancialApiSettlement {
  date: string;
  amount: string;
  currency: string;
  status: string;
}

export interface DealerFinancialApiResponse {
  credit_rating: string;
  credit_limit: string;
  credit_utilized: string;
  credit_utilized_ratio: string;
  default_history: string;
  net_worth: string;
  annual_revenue: string;
  profitability: string;
  recent_settlements: DealerFinancialApiSettlement[];
  account_balances: DealerFinancialApiBalance[];
}

interface DealerFinancialState {
  financialByDealerId: Record<string, DealerFinancialApiResponse | null>;
  loadingByDealerId: Record<string, boolean>;
  errorByDealerId: Record<string, string | null>;
  setFinancialData: (
    dealerId: string,
    financial: DealerFinancialApiResponse,
  ) => void;
  setFinancialLoading: (dealerId: string, loading: boolean) => void;
  setFinancialError: (dealerId: string, error: string | null) => void;
}

import { create } from "zustand";

export const useDealerFinancialStore = create<DealerFinancialState>()((set) => ({
  financialByDealerId: {},
  loadingByDealerId: {},
  errorByDealerId: {},
  setFinancialData: (dealerId, financial) =>
    set((state) => ({
      financialByDealerId: {
        ...state.financialByDealerId,
        [dealerId]: financial,
      },
      errorByDealerId: {
        ...state.errorByDealerId,
        [dealerId]: null,
      },
    })),
  setFinancialLoading: (dealerId, loading) =>
    set((state) => ({
      loadingByDealerId: {
        ...state.loadingByDealerId,
        [dealerId]: loading,
      },
    })),
  setFinancialError: (dealerId, error) =>
    set((state) => ({
      errorByDealerId: {
        ...state.errorByDealerId,
        [dealerId]: error,
      },
    })),
}));
