import React, { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/model/useAuth";
import AdminSidebar from "@/components/admin-sidebar";
import { Menu } from "lucide-react";

const AdminLayout: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const [toggleSideBar, setToggleSideBar] = useState(false);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar
        toggleSideBar={toggleSideBar}
        setToggleSideBar={setToggleSideBar}
      />

      <main className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <header className="flex lg:hidden items-center justify-between p-4 border-b border-border bg-card sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                K
              </span>
            </div>
            <span className="font-semibold text-foreground">Kaucus</span>
          </div>

          <button
            onClick={() => setToggleSideBar(!toggleSideBar)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} className="text-muted-foreground" />
          </button>
        </header>

        {/* Page Content */}
        <div className="animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
