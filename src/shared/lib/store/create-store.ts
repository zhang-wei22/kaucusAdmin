import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { StateCreator, StoreMutatorIdentifier } from 'zustand'

interface CreateStoreOptions {
  name: string
  persist?: boolean
}

export function createStore<T, Mos extends [StoreMutatorIdentifier, unknown][] = []>(
  creator: StateCreator<T, [], Mos>,
  options: CreateStoreOptions
) {
  const withDevtools = devtools(creator as any, {
    name: options.name,
    enabled: import.meta.env.DEV,
  })

  return create<T>()(withDevtools as any)
}
