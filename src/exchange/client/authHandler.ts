/**
 * authHandler.ts - Handle authentication failures at the API client level
 * 
 * This module handles 401 authentication failures from the backend by:
 * 1. Logging out the user (clearing auth store)
 * 2. Redirecting to the login page
 */

import { useAuthStore } from "@/features/auth/model/authStore";
import { useNavigate } from "react-router-dom";

/**
 * Handles authentication failure response from backend (401 status)
 * Clears user session and redirects to login page
 */
export const handleAuthenticationFailure = () => {
  // Clear authentication store
  const { logout } = useAuthStore.getState();
  logout();

  // Redirect to login page
  // Since this is called from axios interceptor, we cannot use React hooks directly
  // Instead, we'll use a workaround: dispatch navigation via a custom event or direct DOM manipulation
  // The most reliable way is to trigger a page redirect
  window.location.href = "/";
};

/**
 * Hook version for use in React components if needed
 */
export const useAuthenticationHandler = () => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleFailure = () => {
    logout();
    navigate("/");
  };

  return { handleFailure };
};
