// features/auth/model/useAuth.ts
import { useAuthStore } from "./authStore";

export const useAuth = () => {
  const { user, isAuthenticated, isLoading, error, csrfToken } = useAuthStore();

  return {
    user: user,
    csrfToken,
    isAuthenticated,
    isLoading,
    error,

    loginSuccess: useAuthStore.getState().loginSuccess,
    logout: useAuthStore.getState().logout,
    setError: useAuthStore.getState().setError,
    setLoading: useAuthStore.getState().setLoading,
  };
};
