import React, { useState } from "react";
import Sidebar from "../components/navbar";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/model/useAuth";

/**
 *
 * THIS IS A PROTECTED ROUTE
 * @returns
 *
 *
 */
const Layout: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth(); // or useAuthStore directly
  const location = useLocation();
  const [toggleSideBar, setToggleSideBar] = useState(false);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login and pass the current location so we can come back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return (
    <div className="flex h-screen">
      <Sidebar
        toggleSideBar={toggleSideBar}
        setToggleSideBar={setToggleSideBar}
      />
      <main className="flex-1 overflow-y-auto w-full ">
        <div className=" flex lg:hidden items-center gap-2  justify-between  p-4">
          <img src="/Kaucus1 LOGO.png" className="h-[40px] " alt="logo" />
          <button
            onClick={() => setToggleSideBar(!toggleSideBar)}
            title="Toggle sidebar"
            aria-label="Toggle sidebar"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11 8L7 12L11 16M17 8L13 12L17 16"
                stroke="#535862"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
