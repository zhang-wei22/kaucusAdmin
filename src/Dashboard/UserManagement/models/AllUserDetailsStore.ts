import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";

/**
 * You can strongly type this later if you already
 * have a User / Broker interface
 */
export interface UserDetails {
  uid: string;
  email: string;
  role: string;
  level: number;
  state: string;
  otp: boolean;
  referral_uid: string | null;
  username: string | null;
  phone: string | null;
  labels: Array<{
    key: string;
    value: string;
    scope: string;
    description: string | null;
    created_at: string;
    updated_at: string;
  }>;
  profiles: any[];
  documents: any[];
  data_storages: any[];
  comments: any[];
  created_at: string;
  updated_at: string;
  data: any;
}

interface AllUsersDetailsState {
  user: UserDetails | null;
  isLoading: boolean;
  errors: string[];

  setUser: (user: UserDetails) => void;
  clearUser: () => void;

  setLoading: (loading: boolean) => void;
  addError: (error: string) => void;
  clearErrors: () => void;
  fetchData: () => Promise<void>;
}

// export const useAllUsersDetailsStore = create<AllUsersDetailsState>()(
//   devtools(
//     persist(
//       (set) => ({
//         user: null,
//         isLoading: false,
//         errors: [],

//         setUser: (user) =>
//           set({ user }, false, "allUsersDetails/setUser"),

//         clearUser: () =>
//           set({ user: null }, false, "allUsersDetails/clearUser"),

//         setLoading: (loading) =>
//           set({ isLoading: loading }, false, "allUsersDetails/setLoading"),

//         addError: (error) =>
//           set(
//             (state) => ({ errors: [...state.errors, error] }),
//             false,
//             "allUsersDetails/addError"
//           ),

//         clearErrors: () =>
//           set({ errors: [] }, false, "allUsersDetails/clearErrors"),
//       }),
//       {
//         name: "contix-all-users-details-storage",
//         storage: createJSONStorage(() => localStorage),
//         partialize: (state) => ({
//           user: state.user, // only persist the user
//         }),
//       }
//     )
//   )
// );

export const useAllUsersDetailsStore = create<AllUsersDetailsState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        isLoading: false,
        errors: [],

        setUser: (user) =>
          set({ user }, false, "allUsersDetails/setUser"),

        clearUser: () =>
          set({ user: null }, false, "allUsersDetails/clearUser"),

        setLoading: (loading) =>
          set({ isLoading: loading }, false, "allUsersDetails/setLoading"),

        addError: (error) =>
          set(
            (state) => ({ errors: [...state.errors, error] }),
            false,
            "allUsersDetails/addError"
          ),

        clearErrors: () =>
          set({ errors: [] }, false, "allUsersDetails/clearErrors"),

        fetchData: async () => {
          try {
            set({ isLoading: true, errors: [] });

            const res = await fetch("/api/user");
            if (!res.ok) throw new Error("Fetch failed");

            const data = await res.json();
            set({ user: data });
          } catch (err: any) {
            set((state) => ({
              errors: [...state.errors, err.message ?? "Unknown error"],
            }));
          } finally {
            set({ isLoading: false });
          }
        },
      }),
      {
        name: "contix-all-users-details-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({ user: state.user }),
      }
    )
  )
);
