import { persist } from "zustand/middleware";
import type { StateCreator, StoreMutatorIdentifier } from "zustand";
import { idbStorage } from "./idb-storage";

interface PersistOptions<T> {
  name: string;
  partialize?: (state: T) => Partial<T>;
}

export function withPersist<T, Mps extends [StoreMutatorIdentifier, unknown][] = [], Mcs extends [StoreMutatorIdentifier, unknown][] = []>(
  creator: StateCreator<T, Mps, Mcs>,
  options: PersistOptions<T>
): StateCreator<T, Mps, [["zustand/persist", unknown], ...Mcs]> {
  return persist(creator, {
    name: options.name,
    storage: idbStorage,
    partialize: options.partialize,
  }) as any;
}
