import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { IssuingHouse } from "../lib/issuingHouse.types";

interface IssuingHouseState {
  entity: IssuingHouse | null;
  setEntity: (entity: IssuingHouse | null) => void;
  reset: () => void;
}

export const useIssuingHouseStore = create<IssuingHouseState>()(
  devtools(
    persist(
      (set) => ({
        entity: null,
        setEntity: (entity) => set({ entity }),
        reset: () => set({ entity: null }),
      }),
      {
        name: "issuing-house-cache",
      },
    ),
    {
      name: "IssuingHouseStore",
    },
  ),
);
