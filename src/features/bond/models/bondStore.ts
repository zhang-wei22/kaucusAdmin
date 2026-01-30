import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";
import type { Bond, BondIssuer } from "../lib/bond.types";

interface BondState {
  issuers: BondIssuer[];
  bonds: Bond[];
  isLoading: boolean;
  errors: string[];

  setIssuers: (issuers: BondIssuer[]) => void;
  addIssuer: (issuer: BondIssuer) => void;
  updateIssuerStatus: (id: string, is_active: boolean) => void;
  removeIssuer: (id: string) => void;
  clearIssuers: () => void;

  setBonds: (bonds: Bond[]) => void;
  addBond: (bond: Bond) => void;
  updateBondStatus: (id: string, status: string) => void;
  removeBond: (id: string) => void;
  clearBonds: () => void;

  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
}

export const useBondStore = create<BondState>()(
  devtools(
    persist(
      (set) => ({
        issuers: [],
        bonds: [],
        isLoading: false,
        errors: [],

        setIssuers: (issuers) =>
          set({ issuers }, false, "bond/setIssuers"),

        addIssuer: (issuer) =>
          set(
            (state) => ({ issuers: [...state.issuers, issuer] }),
            false,
            "bond/addIssuer"
          ),

        updateIssuerStatus: (id, is_active) =>
          set(
            (state) => ({
              issuers: state.issuers.map((i) =>
                i.id === id ? { ...i, is_active } : i
              ),
            }),
            false,
            "bond/updateIssuerStatus"
          ),

        removeIssuer: (id) =>
          set(
            (state) => ({
              issuers: state.issuers.filter((i) => i.id !== id),
            }),
            false,
            "bond/removeIssuer"
          ),

        clearIssuers: () =>
          set({ issuers: [] }, false, "bond/clearIssuers"),

        setBonds: (bonds) =>
          set({ bonds }, false, "bond/setBonds"),

        addBond: (bond) =>
          set(
            (state) => ({ bonds: [...state.bonds, bond] }),
            false,
            "bond/addBond"
          ),

        updateBondStatus: (id, status) =>
          set(
            (state) => ({
              bonds: state.bonds.map((b) =>
                b.id === id ? { ...b, status } : b
              ),
            }),
            false,
            "bond/updateBondStatus"
          ),

        removeBond: (id) =>
          set(
            (state) => ({
              bonds: state.bonds.filter((b) => b.id !== id),
            }),
            false,
            "bond/removeBond"
          ),

        clearBonds: () =>
          set({ bonds: [] }, false, "bond/clearBonds"),

        setLoading: (loading) =>
          set({ isLoading: loading }, false, "bond/setLoading"),

        addError: (error) =>
          set(
            (state) => ({ errors: [...state.errors, error] }),
            false,
            "bond/addError"
          ),

        clearErrors: () =>
          set({ errors: [] }, false, "bond/clearErrors"),
      }),
      {
        name: "contix-bonds-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          issuers: state.issuers,
          bonds: state.bonds,
        }),
      }
    )
  )
);
