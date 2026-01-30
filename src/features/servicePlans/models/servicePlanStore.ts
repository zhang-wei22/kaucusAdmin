import { create } from "zustand";
import { devtools, persist, createJSONStorage } from "zustand/middleware";
import type { ServicePlan } from "../lib/servicePlans.types";

interface ServicePlansState {
  plans: ServicePlan[];
  isLoading: boolean;
  errors: string[];

  // ────────────────────── Actions ──────────────────────
  setPlans: (plans: ServicePlan[]) => void;
  addPlan: (plan: ServicePlan) => void;
  updatePlanStatus: (id: string, status: boolean) => void;
  removePlan: (id: string) => void;

  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
}

export const useServicePlansStore = create<ServicePlansState>()(
  devtools(
    persist(
      (set, get) => ({
        plans: [],
        isLoading: false,
        errors: [],

        setPlans: (plans) => set({ plans }, false, "servicePlans/setPlans"),

        addPlan: (plan) =>
          set(
            (state) => ({ plans: [...state.plans, plan] }),
            false,
            "servicePlans/addPlan"
          ),

        updatePlanStatus: (id, status) =>
          set(
            (state) => ({
              plans: state.plans.map((p) =>
                p.id === id ? { ...p, is_active: status } : p
              ),
            }),
            false,
            "servicePlans/updatePlanStatus"
          ),

        removePlan: (id) =>
          set(
            (state) => ({ plans: state.plans.filter((p) => p.id !== id) }),
            false,
            "servicePlans/removePlan"
          ),

        setLoading: (loading) => set({ isLoading: loading }, false, "servicePlans/setLoading"),

        addError: (error) =>
          set((state) => ({ errors: [...state.errors, error] }), false, "servicePlans/addError"),

        clearErrors: () => set({ errors: [] }, false, "servicePlans/clearErrors"),
      }),
      {
        name: "contix-service-plans-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ plans: state.plans }),
      }
    )
  )
);
