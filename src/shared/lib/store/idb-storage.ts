import { createJSONStorage } from 'zustand/middleware'
import { get, set, del } from 'idb-keyval'

const indexedDBStorage = {
  getItem: async (name: string) => {
    return await get(name)
  },
  setItem: async (name: string, value: string) => {
    await set(name, value)
  },
  removeItem: async (name: string) => {
    await del(name)
  },
}

export const idbStorage = createJSONStorage(() => indexedDBStorage)
