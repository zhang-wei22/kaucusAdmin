// features/users/model/usersStore.ts
import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";

export interface User {
  email: string;
  uid: string;
  role: string; // "superadmin", "admin", "member", "broker"
  level: number;
  otp: boolean;
  state: string; // "active", "pending"
  referral_uid: string | null;
  data: unknown | null;
  username: string | null;
}

interface UsersState {
  users: User[];
  isLoading: boolean;
  errors: string[]; // now as array
  // actions
  setUsers: (users: User[]) => void;
  addUser: (user: User) => void;
  updateUser: (uid: string, updatedData: Partial<User>) => void;
  removeUser: (uid: string) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
  setLoading: (isLoading: boolean) => void;

  // selectors
  getActiveUsers: () => User[];
  getPendingUsers: () => User[];
  getAdmins: () => User[];
  getSuperAdmins: () => User[];
  getMembers: () => User[];
}

const devtoolsOptions = {
  name: "Users Store",
  enabled: true,
};

export const useUsersStore = create<UsersState>()(
  devtools(
    persist(
      (set, get) => ({
        users: [],
        isLoading: false,
        errors: [],

        // actions
        setUsers: (users) => set({ users }),
        addUser: (user) => set((state) => ({ users: [...state.users, user] })),
        updateUser: (uid, updatedData) =>
          set((state) => ({
            users: state.users.map((u) =>
              u.uid === uid ? { ...u, ...updatedData } : u
            ),
          })),

        removeUser: (uid) =>
          set((state) => ({
            users: state.users.filter((u) => u.uid !== uid),
          })),

        addError: (error) =>
          set((state) => ({ errors: [...state.errors, error] })),
        clearErrors: () => set({ errors: [] }),
        setLoading: (isLoading) => set({ isLoading }),

        // selectors
        getActiveUsers: () => get().users.filter((u) => u.state === "active"),
        getPendingUsers: () => get().users.filter((u) => u.state === "pending"),
        getAdmins: () => get().users.filter((u) => u.role === "admin"),

        getSuperAdmins: () =>
          get().users.filter((u) => u.role === "superadmin"),
        getMembers: () => get().users.filter((u) => u.role === "member"),
      }),
      {
        name: "kaucus-users",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          users: state.users,
        }),
        version: 1,
      }
    ),
    devtoolsOptions
  ) 
);
