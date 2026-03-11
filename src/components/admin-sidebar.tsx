import React, { useState, type Dispatch, type SetStateAction } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/model/useAuth";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Building2,
  FileCheck,
  TrendingUp,
  Coins,
  Server,
  ShieldCheck,
  Wallet,
  Users,
  ScrollText,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  LogOut,
  Settings,
  Briefcase,
} from "lucide-react";

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  href?: string;
  isActive?: boolean;
  isCollapsed?: boolean;
  children?: React.ReactNode;
  defaultOpen?: boolean;
}

interface SidebarProps {
  toggleSideBar: boolean;
  setToggleSideBar: Dispatch<SetStateAction<boolean>>;
}

const NavItem: React.FC<NavItemProps> = ({
  icon: Icon,
  label,
  href,
  isActive,
  isCollapsed,
  children,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const hasChildren = Boolean(children);

  if (hasChildren) {
    return (
      <div className="w-full">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex items-center justify-between w-full gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
            isActive
              ? "bg-accent text-accent-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          <span className="flex items-center gap-3">
            <Icon size={18} strokeWidth={1.5} />
            {!isCollapsed && <span>{label}</span>}
          </span>
          {!isCollapsed && (
            <span className="transition-transform duration-200">
              {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </span>
          )}
        </button>

        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            isOpen && !isCollapsed
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0",
          )}
        >
          <div className="mt-1 ml-4 pl-3 border-l border-border space-y-1">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Link
      to={href || "#"}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
        isActive
          ? "bg-accent text-accent-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon size={18} strokeWidth={1.5} />
      {!isCollapsed && <span>{label}</span>}
    </Link>
  );
};

const SubNavItem: React.FC<{
  label: string;
  href: string;
  isActive?: boolean;
}> = ({ label, href, isActive }) => (
  <Link
    to={href}
    className={cn(
      "block py-2 px-3 text-sm rounded-md transition-all duration-200",
      isActive
        ? "text-accent-foreground font-medium bg-accent/50"
        : "text-muted-foreground hover:text-foreground hover:bg-muted",
    )}
  >
    {label}
  </Link>
);

export default function AdminSidebar({
  toggleSideBar,
  setToggleSideBar,
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const { logout } = useAuth();

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + "/");
  const isGroupActive = (paths: string[]) =>
    paths.some((path) => location.pathname.startsWith(path));

  return (
    <>
      {/* Mobile Overlay */}
      {toggleSideBar && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setToggleSideBar(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:relative z-50 bg-card border-r border-border h-screen flex flex-col transition-all duration-300 ease-in-out",
          isCollapsed ? "w-[72px]" : "w-[280px]",
          toggleSideBar
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">
                  K
                </span>
              </div>
              <span className="font-semibold text-foreground">Kaucus</span>
            </div>
          )}

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-muted transition-colors hidden lg:flex"
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Menu size={18} className="text-muted-foreground" />
          </button>

          <button
            onClick={() => setToggleSideBar(false)}
            className="p-2 rounded-lg hover:bg-muted transition-colors lg:hidden"
          >
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
          {/* Dashboard */}
          <NavItem
            icon={LayoutDashboard}
            label="Dashboard"
            href="/"
            isActive={
              location.pathname === "/" || location.pathname === "/home"
            }
            isCollapsed={isCollapsed}
          />

          {/* Participants */}
          <NavItem
            icon={Building2}
            label="Participants"
            isActive={isGroupActive(["/participants"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/participants"])}
          >
            <SubNavItem
              label="Brokers"
              href="/participants/brokers"
              isActive={isActive("/participants/brokers")}
            />
            <SubNavItem
              label="Issuing Mode"
              href="/participants/issuing-houses"
              isActive={isActive("/participants/issuing-houses")}
            />
            <SubNavItem
              label="Dealers"
              href="/participants/dealers"
              isActive={isActive("/participants/dealers")}
            />
            <SubNavItem
              label="Market Makers"
              href="/participants/market-makers"
              isActive={isActive("/participants/market-makers")}
            />
          </NavItem>

          {/* All Entities */}
          <NavItem
            icon={Users}
            label="All Entities"
            href="/all-entities"
            isActive={isActive("/all-entities")}
            isCollapsed={isCollapsed}
          />

          {/* Services */}
          <NavItem
            icon={Briefcase}
            label="Services"
            href="/services"
            isActive={isActive("/services")}
            isCollapsed={isCollapsed}
          />

          {/* Licensing & Approvals */}
          <NavItem
            icon={FileCheck}
            label="Licensing & Approvals"
            href="/licensing"
            isActive={isGroupActive(["/licensing"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/licensing"])}
          />
          {/* <SubNavItem
              label="Approved"
              href="/licensing/approved"
              isActive={isActive("/licensing/approved")}
            />
            <SubNavItem
              label="Pending"
              href="/licensing/pending"
              isActive={isActive("/licensing/pending")}
            />
            <SubNavItem
              label="Rejected"
              href="/licensing/rejected"
              isActive={isActive("/licensing/rejected")}
            /> */}

          {/* Markets */}
          <NavItem
            icon={TrendingUp}
            label="Markets"
            isActive={isGroupActive(["/markets"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/markets"])}
          >
            <SubNavItem
              label="Primary Market"
              href="/markets/primary"
              isActive={isActive("/markets/primary")}
            />
            <SubNavItem
              label="Secondary Market"
              href="/markets/secondary"
              isActive={isActive("/markets/secondary")}
            />
            <SubNavItem
              label="Private Market"
              href="/markets/private"
              isActive={isActive("/markets/private")}
            />
          </NavItem>

          {/* Assets & Listings */}
          <NavItem
            icon={Coins}
            label="Assets & Listings"
            isActive={isGroupActive(["/assets"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/assets"])}
          >
            <SubNavItem
              label="Asset Registry"
              href="/assets/registry"
              isActive={isActive("/assets/registry")}
            />
            <SubNavItem
              label="IPO Listings"
              href="/assets/ipo"
              isActive={isActive("/assets/ipo")}
            />
            <SubNavItem
              label="Private Assets"
              href="/assets/private"
              isActive={isActive("/assets/private")}
            />
            <SubNavItem
              label="Corporate Actions"
              href="/assets/corporate-actions"
              isActive={isActive("/assets/corporate-actions")}
            />
          </NavItem>

          {/* Infrastructure */}
          <NavItem
            icon={Server}
            label="Infrastructure"
            isActive={isGroupActive(["/infrastructure"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/infrastructure"])}
          >
            <SubNavItem
              label="Matching Engine"
              href="/infrastructure/matching-engine"
              isActive={isActive("/infrastructure/matching-engine")}
            />
            <SubNavItem
              label="Wallets & Treasury"
              href="/infrastructure/wallets"
              isActive={isActive("/infrastructure/wallets")}
            />
            <SubNavItem
              label="Settlement"
              href="/infrastructure/settlement"
              isActive={isActive("/infrastructure/settlement")}
            />
            <SubNavItem
              label="APIs & Webhooks"
              href="/infrastructure/apis"
              isActive={isActive("/infrastructure/apis")}
            />
            <SubNavItem
              label="System Health"
              href="/infrastructure/health"
              isActive={isActive("/infrastructure/health")}
            />
          </NavItem>

          {/* Compliance & Risk */}
          <NavItem
            icon={ShieldCheck}
            label="Compliance & Risk"
            isActive={isGroupActive(["/compliance"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/compliance"])}
          >
            <SubNavItem
              label="Document Vault"
              href="/compliance/documents"
              isActive={isActive("/compliance/documents")}
            />
            <SubNavItem
              label="Expiring Licenses"
              href="/compliance/expiring"
              isActive={isActive("/compliance/expiring")}
            />
            <SubNavItem
              label="Jurisdiction Rules"
              href="/compliance/jurisdictions"
              isActive={isActive("/compliance/jurisdictions")}
            />
            <SubNavItem
              label="Risk Flags"
              href="/compliance/risks"
              isActive={isActive("/compliance/risks")}
            />
          </NavItem>

          {/* Financials */}
          <NavItem
            icon={Wallet}
            label="Financials"
            isActive={isGroupActive(["/financials"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/financials"])}
          >
            <SubNavItem
              label="Platform Fees"
              href="/financials/platform-fees"
              isActive={isActive("/financials/platform-fees")}
            />
            <SubNavItem
              label="Broker Fees"
              href="/financials/broker-fees"
              isActive={isActive("/financials/broker-fees")}
            />
            <SubNavItem
              label="Settlements"
              href="/financials/settlements"
              isActive={isActive("/financials/settlements")}
            />
            <SubNavItem
              label="Payouts"
              href="/financials/payouts"
              isActive={isActive("/financials/payouts")}
            />
          </NavItem>

          {/* Admin & Governance */}
          <NavItem
            icon={Users}
            label="Admin & Governance"
            isActive={isGroupActive(["/admin"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/admin"])}
          >
            <SubNavItem
              label="Admin Users"
              href="/admin/users"
              isActive={isActive("/admin/users")}
            />
            <SubNavItem
              label="Roles & Permissions"
              href="/admin/roles"
              isActive={isActive("/admin/roles")}
            />
            <SubNavItem
              label="Approval Policies"
              href="/admin/policies"
              isActive={isActive("/admin/policies")}
            />
            <SubNavItem
              label="System Controls"
              href="/admin/controls"
              isActive={isActive("/admin/controls")}
            />
          </NavItem>

          {/* Audit & Logs */}
          <NavItem
            icon={ScrollText}
            label="Audit & Logs"
            isActive={isGroupActive(["/audit"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/audit"])}
          >
            <SubNavItem
              label="User Actions"
              href="/audit/user-actions"
              isActive={isActive("/audit/user-actions")}
            />
            <SubNavItem
              label="Admin Actions"
              href="/audit/admin-actions"
              isActive={isActive("/audit/admin-actions")}
            />
            <SubNavItem
              label="License Decisions"
              href="/audit/license-decisions"
              isActive={isActive("/audit/license-decisions")}
            />
            <SubNavItem
              label="Document Access"
              href="/audit/document-access"
              isActive={isActive("/audit/document-access")}
            />
            <SubNavItem
              label="System Events"
              href="/audit/system-events"
              isActive={isActive("/audit/system-events")}
            />
            <SubNavItem
              label="Metrics"
              href="/audit/metrics"
              isActive={isActive("/audit/metrics")}
            />
          </NavItem>
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-border space-y-1">
          {/* <NavItem
            icon={Settings}
            label="Settings"
            href="/settings"
            isActive={isActive("/settings")}
            isCollapsed={isCollapsed}
          /> */}

          <NavItem
            icon={Settings}
            label="Settings"
            isActive={isGroupActive(["/settings"])}
            isCollapsed={isCollapsed}
            defaultOpen={isGroupActive(["/settings"])}
          >
            <SubNavItem
              label="Broadcast"
              href="/settings/broadcast"
              isActive={isActive("/settings/broadcast")}
            />
            <SubNavItem
              label="Team Management"
              href="/settings/team-management"
              isActive={isActive("/settings/team-management")}
            />
            <SubNavItem
              label="Blockchain"
              href="/settings/blockchain"
              isActive={isActive("/settings/blockchain")}
            />
            <SubNavItem
              label="Fees Schedule"
              href="/settings/fees-schedule"
              isActive={isActive("/settings/fees-schedule")}
            />
          </NavItem>

          <button
            onClick={logout}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 w-full",
              "text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
            )}
          >
            <LogOut size={18} strokeWidth={1.5} />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
