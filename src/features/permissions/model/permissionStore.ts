// features/permissions/model/permissionsStore.ts
import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";

export interface Permission {
  id: number;
  action: "ACCEPT" | "AUDIT" | "DENY";
  role: string;
  verb: "ALL" | "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  topic: string | null;
  created_at: string;
  updated_at: string;
}

interface PermissionsState {
  permissions: Permission[];
  isLoading: boolean;
  errors: string[];

  // actions
  setPermissions: (permissions: Permission[]) => void;
  addPermission: (permission: Permission) => void;
  updatePermission: (id: number, updated: Partial<Permission>) => void;
  removePermission: (id: number) => void;

  addError: (error: string) => void;
  clearErrors: () => void;
  setLoading: (isLoading: boolean) => void;

  // selectors
  getByRole: (role: string) => Permission[];
  getByAction: (action: Permission["action"]) => Permission[];
  getByVerb: (verb: Permission["verb"]) => Permission[];
  getByPath: (path: string) => Permission[];

  // permission helpers (important)
  canAccess: (role: string, verb: Permission["verb"], path: string) => boolean;
}

const devtoolsOptions = {
  name: "Permissions Store",
  enabled: true,
};

export const usePermissionsStore = create<PermissionsState>()(
  devtools(
    persist(
      (set, get) => ({
        permissions: [],
        isLoading: false,
        errors: [],

        // ───────── actions ─────────
        setPermissions: (permissions) =>
          set({ permissions }, false, "permissions/setPermissions"),

        addPermission: (permission) =>
          set(
            (state) => ({
              permissions: [...state.permissions, permission],
            }),
            false,
            "permissions/addPermission"
          ),

        updatePermission: (id, updated) =>
          set(
            (state) => ({
              permissions: state.permissions.map((p) =>
                p.id === id ? { ...p, ...updated } : p
              ),
            }),
            false,
            "permissions/updatePermission"
          ),

        removePermission: (id) =>
          set(
            (state) => ({
              permissions: state.permissions.filter((p) => p.id !== id),
            }),
            false,
            "permissions/removePermission"
          ),

        addError: (error) =>
          set(
            (state) => ({ errors: [...state.errors, error] }),
            false,
            "permissions/addError"
          ),

        clearErrors: () =>
          set({ errors: [] }, false, "permissions/clearErrors"),

        setLoading: (isLoading) =>
          set({ isLoading }, false, "permissions/setLoading"),

        // ───────── selectors ─────────
        getByRole: (role) => get().permissions.filter((p) => p.role === role),

        getByAction: (action) =>
          get().permissions.filter((p) => p.action === action),

        getByVerb: (verb) => get().permissions.filter((p) => p.verb === verb),

        getByPath: (path) =>
          get().permissions.filter((p) => p.path.startsWith(path)),

        /**
         * Core permission check
         * - role match
         * - verb match OR ALL
         * - path prefix match
         * - ACCEPT beats everything
         */
        canAccess: (role, verb, path) => {
          return get().permissions.some((p) => {
            if (p.role !== role) return false;
            if (p.action !== "ACCEPT") return false;

            const verbMatch = p.verb === "ALL" || p.verb === verb;

            const pathMatch = path.startsWith(p.path);

            return verbMatch && pathMatch;
          });
        },
      }),
      {
        name: "kaucus-permissions",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          permissions: state.permissions,
        }),
        version: 1,
      }
    ),
    devtoolsOptions
  )
);
