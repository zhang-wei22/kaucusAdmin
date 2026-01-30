import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { registerReset } from "../lib/store/reset";

interface AppState {
  sidebarOpen: boolean;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  toggleSidebar: () => void;
  reset: () => void;
}

const initialState = {
  sidebarOpen: true,
  theme: "light" as const,
};

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
        setTheme: (theme) => set({ theme }),
        reset: () => set(initialState),
      }),
      {
        name: "app-ui",
        partialize: (state) => ({
          sidebarOpen: state.sidebarOpen,
          theme: state.theme,
        }),
      },
    ),
    { name: "AppStore" },
  ),
);

registerReset(() => useAppStore.getState().reset());
