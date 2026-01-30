import React, { useState, type Dispatch, type SetStateAction } from "react";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Home,
  ChevronRight,
  ChevronDown,
  Settings,
  Wallet,
  TrendingUp,
  Users,
  LayoutDashboard,
  Eye,
  ArrowLeftRight,
  BarChart3,
  FileText,
  User,
  AlertTriangle,
  Wrench,
  ShieldCheck,
  Link2,
  MegaphoneIcon,
  Network,
  Percent,
  ChartLine,
  CircleDollarSign,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/features/auth/model/useAuth";
import Logo from "./navbar/icons/Logo";

interface SectionProps {
  label: string;
  icon: React.ComponentType<{ size?: number }> | LucideIcon;
  open: boolean;
  toggle: (label: string) => void;
  children?: ReactNode;
  openSideBar: boolean;
}

const DerivativesIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2.5 18.334H17.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.66665 6.98242H3.33333C2.875 6.98242 2.5 7.35742 2.5 7.81576V14.9991C2.5 15.4574 2.875 15.8324 3.33333 15.8324H4.66665C5.12498 15.8324 5.49998 15.4574 5.49998 14.9991V7.81576C5.49998 7.35742 5.12498 6.98242 4.66665 6.98242Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.6667 4.32422H9.33334C8.87501 4.32422 8.50001 4.69922 8.50001 5.15755V14.9992C8.50001 15.4575 8.87501 15.8325 9.33334 15.8325H10.6667C11.125 15.8325 11.5 15.4575 11.5 14.9992V5.15755C11.5 4.69922 11.125 4.32422 10.6667 4.32422Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16.6667 1.66602H15.3334C14.875 1.66602 14.5 2.04102 14.5 2.49935V14.9993C14.5 15.4577 14.875 15.8327 15.3334 15.8327H16.6667C17.125 15.8327 17.5 15.4577 17.5 14.9993V2.49935C17.5 2.04102 17.125 1.66602 16.6667 1.66602Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const UserManagementIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 9.99935C12.3012 9.99935 14.1667 8.13387 14.1667 5.83268C14.1667 3.5315 12.3012 1.66602 10 1.66602C7.69881 1.66602 5.83333 3.5315 5.83333 5.83268C5.83333 8.13387 7.69881 9.99935 10 9.99935Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.1583 18.3333C17.1583 15.1083 13.95 12.5 10 12.5C6.05 12.5 2.84167 15.1083 2.84167 18.3333"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WalletIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.8333 7.5H5.83333"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.3334 9.14098V10.8577C18.3334 11.316 17.9667 11.691 17.5 11.7077H15.8667C14.9667 11.7077 14.1417 11.0493 14.0667 10.1493C14.0167 9.62433 14.2167 9.13266 14.5667 8.791C14.875 8.47433 15.3 8.29102 15.7667 8.29102H17.5C17.9667 8.30768 18.3334 8.68265 18.3334 9.14098Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.5667 8.79101C14.2167 9.13267 14.0167 9.62434 14.0667 10.1493C14.1417 11.0493 14.9666 11.7077 15.8666 11.7077H17.5V12.916C17.5 15.416 15.8333 17.0827 13.3333 17.0827H5.83333C3.33333 17.0827 1.66667 15.416 1.66667 12.916V7.08268C1.66667 4.81602 3...."
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Section: React.FC<SectionProps> = ({
  label,
  icon: Icon,
  open,
  toggle,
  children,
  openSideBar,
}) => {
  const sectionRoutes: Record<string, string[]> = {
    "Wallet & Treasury": ["/overview", "/WalletMonitoring", "/FundMovement"],
    "Derivatives Module": ["/Tradingpairs", "/ProductContact"],
    "User Management": ["/AllUsers", "/FlaggedUsers"],
    Exchange: ["/Currencies"],
    Settings: [
      "/Broadcasts",
      "/Team Management",
      "/Blockchains",
      "/FeesSchedule",
    ],
  };
  const isActive =
    sectionRoutes[label]?.some((path) => location.pathname.startsWith(path)) ??
    false;

  return (
    <div className="w-full">
      <button
        onClick={() => toggle(label)}
        className={`flex items-center justify-between w-full gap-2 p-2 text-sm font-medium rounded-lg transition-all duration-300
                      ${
                        isActive
                          ? "bg-[#EFF8FF] text-[#1570EF]"
                          : "bg-transparent text-[#535862] hover:bg-gray-100"
                      }
               `}
      >
        <p className="flex items-center gap-2">
          <Icon
            size={18}
            className={isActive ? " text-[#1570EF]" : "text-[#535862]"}
          />{" "}
          <p className={`${openSideBar ? "hidden" : "block"}`}>{label}</p>
        </p>
        {open ? (
          <ChevronDown
            size={16}
            className="transition-transform duration-400 rotate-180"
          />
        ) : (
          <ChevronRight
            size={16}
            className="transition-transform duration-400"
          />
        )}
      </button>

      <div
        className={`
                overflow-hidden transition-all duration-700 ease-in-out
                ${open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}
            `}
      >
        <div
          className={`mt-2 flex ml-2  flex-col ${
            openSideBar ? "border-s-0 " : "  border-s-2"
          }   text-sm text-gray-600 origin-top animate-slideDown`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

interface SubItemProps {
  label: string;
  link: string;
  icon?: React.ComponentType<{ className?: string }>;
  openSideBar?: boolean;
}

const SubItem: React.FC<SubItemProps> = ({
  label,
  link,
  icon: Icon,
  openSideBar,
}) => {
  const location = useLocation();

  const isActive = location.pathname.startsWith(link);

  return (
    <Link
      to={link}
      className={`flex items-center gap-2 py-1 ${
        openSideBar ? "ml-0 " : "ml-7"
      }  text-sm text-gray-600 hover:text-gray-900 transition-all duration-300`}
    >
      {Icon && openSideBar ? (
        <Icon className="w-4 h-4 text-gray-500" />
      ) : (
        <span
          className={`whitespace-nowrap ${
            isActive ? "text-[#1570EF]" : "text-[#535862]"
          } hover:text-[#1570EF]`}
        >
          {label}
        </span>
      )}
    </Link>
  );
};

interface sideBarProps {
  toggleSideBar: boolean;
  setToggleSideBar: Dispatch<SetStateAction<boolean>>;
}

export default function Sidebar({
  toggleSideBar,
  setToggleSideBar,
}: sideBarProps) {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [openSideBar, setOpenSideBar] = useState<boolean>(false);
  console.log(openSideBar);

  const location = useLocation();
  console.log(location.pathname);

  const { logout } = useAuth();
  const toggle = (label: string) => {
    setOpenSection((prev) => (prev === label ? null : label));
  };

  return (
    <>
      <aside
        className={`bg-white border-r ${
          openSideBar ? " w-[70px] " : "w-[260px]"
        } transition-all duration-700 h-screen no-scrollbar flex-col p-4 overflow-y-auto select-none hidden lg:flex `}
      >
        <div className="flex items-center gap-2  justify-between">
          <Logo />

          <button onClick={() => setOpenSideBar(!openSideBar)}>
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

        <div
          className={`px-2 py-1.5 h-[40px] border-2 rounded-lg my-5 items-center gap-2 ${
            openSideBar ? "hidden " : "flex"
          }`}
        >
          <span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z"
                stroke="#717680"
                stroke-width="1.66667"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search"
            className="w-full  text-sm border-0  focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <nav
          className={`flex flex-col gap-3 text-gray-700 text-sm ${
            openSideBar ? "items-start " : "items-center "
          } `}
        >
          <a
            href="/Home"
            className={`flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 w-full ${
              location.pathname === "/Home"
                ? "bg-[#EFF8FF] text-[#1570EF]"
                : "bg-transparent text-[#535862]"
            }`}
          >
            <Home size={18} />{" "}
            <span className={`${openSideBar ? "hidden" : "block"}`}>Home</span>
          </a>

          <a
            href="/currencies"
            className={`flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 w-full ${
              location.pathname === "/currencies"
                ? "bg-[#EFF8FF] text-[#1570EF]"
                : "bg-transparent text-[#535862]"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.22656 11.9422C7.22656 13.0172 8.05156 13.8839 9.07656 13.8839H11.1682C12.0599 13.8839 12.7849 13.1255 12.7849 12.1922C12.7849 11.1755 12.3432 10.8172 11.6849 10.5839L8.32656 9.41719C7.66823 9.18385 7.22656 8.82552 7.22656 7.80885C7.22656 6.87552 7.95156 6.11719 8.84323 6.11719H10.9349C11.9599 6.11719 12.7849 6.98385 12.7849 8.05885"
                stroke={
                  location.pathname === "/listing" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 5V15"
                stroke={
                  location.pathname === "/currencies" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 18.3327H7.5C3.33333 18.3327 1.66667 16.666 1.66667 12.4993V7.49935C1.66667 3.33268 3.33333 1.66602 7.5 1.66602H12.5C16.6667 1.66602 18.3333 3.33268 18.3333 7.49935V12.4993C18.3333 16.666 16.6667 18.3327 12.5 18.3327Z"
                stroke={
                  location.pathname === "/listing" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              Currencies
            </span>
          </a>
          <a
            href="/listing"
            className={`flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 w-full ${
              location.pathname === "/listing"
                ? "bg-[#EFF8FF] text-[#1570EF]"
                : "bg-transparent text-[#535862]"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.22656 11.9422C7.22656 13.0172 8.05156 13.8839 9.07656 13.8839H11.1682C12.0599 13.8839 12.7849 13.1255 12.7849 12.1922C12.7849 11.1755 12.3432 10.8172 11.6849 10.5839L8.32656 9.41719C7.66823 9.18385 7.22656 8.82552 7.22656 7.80885C7.22656 6.87552 7.95156 6.11719 8.84323 6.11719H10.9349C11.9599 6.11719 12.7849 6.98385 12.7849 8.05885"
                stroke={
                  location.pathname === "/listing" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 5V15"
                stroke={
                  location.pathname === "/listing" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 18.3327H7.5C3.33333 18.3327 1.66667 16.666 1.66667 12.4993V7.49935C1.66667 3.33268 3.33333 1.66602 7.5 1.66602H12.5C16.6667 1.66602 18.3333 3.33268 18.3333 7.49935V12.4993C18.3333 16.666 16.6667 18.3327 12.5 18.3327Z"
                stroke={
                  location.pathname === "/listing" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              Listings
            </span>
          </a>

          <Section
            label="Derivatives Module"
            icon={TrendingUp}
            open={openSection === "Derivatives Module"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem
              label="Trading Pairs"
              link="/Tradingpairs"
              icon={BarChart3}
              openSideBar={openSideBar}
            />
            <SubItem
              label="Product Contract"
              link="/ProductContact"
              icon={FileText}
              openSideBar={openSideBar}
            />
          </Section>

          <Section
            label="User Management"
            icon={Users}
            open={openSection === "User Management"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem
              label="All Users"
              link="/AllUsers"
              icon={User}
              openSideBar={openSideBar}
            />
            <SubItem
              label="Flagged Users"
              link="/FlaggedUsers"
              icon={AlertTriangle}
              openSideBar={openSideBar}
            />
            <SubItem
              label="Permissions"
              link="/Permissions"
              icon={AlertTriangle}
              openSideBar={openSideBar}
            />
          </Section>

          <Section
            label="Exchange"
            icon={ChartLine}
            open={openSection === "Exchange"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem label="Currencies and Assets" link="/exchange/currencies" icon={CircleDollarSign} openSideBar={openSideBar}/>
          </Section>

          <Link
            to={"/TradingMonitoring"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100 w-full
                    ${
                      location.pathname === "/TradingMonitoring"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                    `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke={
                    location.pathname === "/TradingMonitoring"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  d="M3.35 4.97435C2.29167 6.37435 1.66667 8.11602 1.66667 9.99935C1.66667 14.5993 5.4 18.3327 10 18.3327C14.6 18.3327 18.3333 14.5993 18.3333 9.99935C18.3333 5.39935 14.6 1.66602 10 1.66602"
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M4.16667 9.99935C4.16667 13.2243 6.775 15.8327 10 15.8327C13.225 15.8327 15.8333 13.2243 15.8333 9.99935C15.8333 6.77435 13.225 4.16602 10 4.16602"
                  stroke={
                    location.pathname === "/TradingMonitoring"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 13.3327C11.8417 13.3327 13.3333 11.841 13.3333 9.99935C13.3333 8.15768 11.8417 6.66602 10 6.66602"
                  stroke={
                    location.pathname === "/TradingMonitoring"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Trading Monitoring
            </span>
          </Link>

          <Link
            to={"/PrivateMarket"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100 w-full
                    ${
                      location.pathname === "/PrivateMarket"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                `}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18.3333 7.08268C18.3333 10.0743 15.9083 12.4993 12.9167 12.4993C12.775 12.4993 12.625 12.491 12.4833 12.4827C12.275 9.84102 10.1583 7.72434 7.51666 7.51601C7.50832 7.37434 7.5 7.22435 7.5 7.08268C7.5 4.09102 9.925 1.66602 12.9167 1.66602C15.9083 1.66602 18.3333 4.09102 18.3333 7.08268Z"
                stroke={
                  location.pathname === "/PrivateMarket" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M12.5 12.9167C12.5 15.9083 10.075 18.3333 7.08333 18.3333C4.09167 18.3333 1.66667 15.9083 1.66667 12.9167C1.66667 9.925 4.09167 7.5 7.08333 7.5C7.225 7.5 7.37499 7.50832 7.51666 7.51666C10.1583 7.72499 12.275 9.84168 12.4833 12.4833C12.4917 12.625 12.5 12.775 12.5 12.9167Z"
                stroke={
                  location.pathname === "/PrivateMarket" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M4.65833 1.66602H2.5C2.04167 1.66602 1.66667 2.04102 1.66667 2.49935V4.65768C1.66667 5.39935 2.56666 5.77434 3.09166 5.24934L5.24999 3.09101C5.76666 2.56601 5.4 1.66602 4.65833 1.66602Z"
                stroke={
                  location.pathname === "/PrivateMarket" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15.3417 18.3342H17.5C17.9583 18.3342 18.3333 17.9592 18.3333 17.5009V15.3425C18.3333 14.6009 17.4333 14.2259 16.9083 14.7509L14.75 16.9092C14.2333 17.4342 14.6 18.3342 15.3417 18.3342Z"
                stroke={
                  location.pathname === "/PrivateMarket" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Private Market
            </span>
          </Link>
          <Section
            label="Wallet & Treasury"
            icon={Wallet}
            open={openSection === "Wallet & Treasury"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem
              label="Overview"
              link="/overview"
              icon={LayoutDashboard}
              openSideBar={openSideBar}
            />
            <SubItem
              label="Wallet Monitoring"
              link="/WalletMonitoring"
              icon={Eye}
              openSideBar={openSideBar}
            />
            <SubItem
              label="Fund Movement"
              link="/FundMovement"
              icon={ArrowLeftRight}
              openSideBar={openSideBar}
            />
          </Section>

          <Link
            to={"/TradingAnalytics"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100 w-full
                    ${
                      location.pathname === "/TradingAnalytics"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.83333 8.94922V11.6159"
                  stroke={
                    location.pathname === "/TradingAnalytics"
                      ? "#1570EF"
                      : "#535862"
                  }
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 7.5V13.0667"
                  stroke={
                    location.pathname === "/TradingAnalytics"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M14.1667 8.94922V11.6159"
                  stroke={
                    location.pathname === "/TradingAnalytics"
                      ? "#535862"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.5 18.3327H12.5C16.6667 18.3327 18.3333 16.666 18.3333 12.4993V7.49935C18.3333 3.33268 16.6667 1.66602 12.5 1.66602H7.5C3.33333 1.66602 1.66667 3.33268 1.66667 7.49935V12.4993C1.66667 16.666 3.33333 18.3327 7.5 18.3327Z"
                  stroke={
                    location.pathname === "/TradingAnalytics"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Reports & Analytics
            </span>
          </Link>

          <Link
            to={"/ApiDev"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100 w-full
                    ${
                      location.pathname === "/ApiDev"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 18.3327C14.6024 18.3327 18.3333 14.6017 18.3333 9.99935C18.3333 5.39698 14.6024 1.66602 10 1.66602C5.39763 1.66602 1.66667 5.39698 1.66667 9.99935C1.66667 14.6017 5.39763 18.3327 10 18.3327Z"
                  stroke={
                    location.pathname === "/ApiDev" ? "#1570EF" : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.23332 9.92549L8.60832 10.2671L7.81667 13.4672C7.63333 14.2172 7.99999 14.4671 8.63332 14.0255L12.95 11.0338C13.475 10.6672 13.4 10.2422 12.775 10.0838L11.4 9.74218L12.1917 6.54216C12.375 5.79216 12.0083 5.54218 11.375 5.98384L7.05833 8.97553C6.53333 9.3422 6.60832 9.76716 7.23332 9.92549Z"
                  stroke={
                    location.pathname === "/ApiDev" ? "#1570EF" : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              API & Developer
            </span>
          </Link>

          <Link
            to={"/MarketMarker"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100 w-full
                    ${
                      location.pathname === "/MarketMarker"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.3083 1.79219L17.8083 4.79217C18.1 4.90883 18.3333 5.25883 18.3333 5.56716V8.33383C18.3333 8.79217 17.9583 9.16717 17.5 9.16717H2.5C2.04167 9.16717 1.66667 8.79217 1.66667 8.33383V5.56716C1.66667 5.25883 1.90001 4.90883 2.19167 4.79217L9.69167 1.79219C9.85834 1.72552 10.1417 1.72552 10.3083 1.79219Z"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.3333 18.3333H1.66667V15.8333C1.66667 15.375 2.04167 15 2.5 15H17.5C17.9583 15 18.3333 15.375 18.3333 15.8333V18.3333Z"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M3.33333 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M6.66667 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.3333 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M16.6667 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M0.833332 18.334H19.1667"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 7.08398C10.6904 7.08398 11.25 6.52434 11.25 5.83398C11.25 5.14363 10.6904 4.58398 10 4.58398C9.30964 4.58398 8.75 5.14363 8.75 5.83398C8.75 6.52434 9.30964 7.08398 10 7.08398Z"
                  stroke="#535862"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Market Maker & Institutions
            </span>
          </Link>

          <Link
            to={"/Documents"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100 w-full
                    ${
                      location.pathname === "/Documents"
                        ? "text-[#1570EF]  bg-blue-50"
                        : "bg-transparent"
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 18.3327H12.5C16.6667 18.3327 18.3333 16.666 18.3333 12.4993V7.49935C18.3333 3.33268 16.6667 1.66602 12.5 1.66602H7.5C3.33333 1.66602 1.66667 3.33268 1.66667 7.49935V12.4993C1.66667 16.666 3.33333 18.3327 7.5 18.3327Z"
                  stroke={
                    location.pathname === "/Documents" ? "#1570EF" : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.125 7.5H6.875"
                  stroke={
                    location.pathname === "/Documents" ? "#1570EF" : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.125 12.5H6.875"
                  stroke={
                    location.pathname === "/Documents" ? "#1570EF" : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Documents & Content
            </span>
          </Link>

          <Link
            to={"/Message"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100 w-full
                    ${
                      location.pathname === "/Message"
                        ? "text-[#1570EF]  bg-blue-50"
                        : "bg-transparent"
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.3333 5.20768V9.45766C18.3333 10.516 17.9833 11.4077 17.3583 12.0243C16.7417 12.6493 15.85 12.9993 14.7917 12.9993V14.5077C14.7917 15.0743 14.1583 15.416 13.6917 15.0993L12.8833 14.566C12.9583 14.3077 12.9917 14.0243 12.9917 13.7243V10.3327C12.9917 8.6327 11.8583 7.49935 10.1583 7.49935H4.5C4.38333 7.49935 4.275 7.5077 4.16667 7.51603V5.20768C4.16667 3.08268 5.58333 1.66602 7.70834 1.66602H14.7917C16.9167 1.66602 18.3333 3.08268 18.3333 5.20768Z"
                  stroke={
                    location.pathname === "/Message" ? "#1570EF" : "#535862"
                  }
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M12.9917 10.3334V13.725C12.9917 14.025 12.9583 14.3083 12.8833 14.5667C12.575 15.7917 11.5583 16.5583 10.1583 16.5583H7.89167L5.375 18.2333C5 18.4917 4.5 18.2167 4.5 17.7667V16.5583C3.65 16.5583 2.94167 16.275 2.45 15.7833C1.95 15.2833 1.66667 14.575 1.66667 13.725V10.3334C1.66667 8.75002 2.65 7.65835 4.16667 7.51668C4.275 7.50835 4.38333 7.5 4.5 7.5H10.1583C11.8583 7.5 12.9917 8.63335 12.9917 10.3334Z"
                  stroke={
                    location.pathname === "/Message" ? "#1570EF" : "#535862"
                  }
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Messaging
            </span>
          </Link>

          <hr />

          <Link
            to="/dashboard/Admin"
            className={`flex items-center gap-2 px-2  py-2 rounded-lg ${
              location.pathname === "/dashboard/Admin"
                ? "bg-blue-50 text-blue-700 "
                : "bg-transparent hover:bg-gray-100"
            } font-medium w-full`}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 18.3327H12.5C16.6667 18.3327 18.3333 16.666 18.3333 12.4993V7.49935C18.3333 3.33268 16.6667 1.66602 12.5 1.66602H7.5C3.33333 1.66602 1.66667 3.33268 1.66667 7.49935V12.4993C1.66667 16.666 3.33333 18.3327 7.5 18.3327Z"
                  stroke={
                    location.pathname === "/dashboard/Admin"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M6.10833 12.0758L8.09167 9.50078C8.375 9.13411 8.9 9.06745 9.26667 9.35078L10.7917 10.5508C11.1583 10.8341 11.6833 10.7674 11.9667 10.4091L13.8917 7.92578"
                  stroke={
                    location.pathname === "/dashboard/Admin"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Admin Activity
            </span>
          </Link>

          <Link
            to="/services"
            className={`flex items-center gap-2 px-2  py-2 rounded-lg ${
              location.pathname === "/services"
                ? "bg-blue-50 text-blue-700 "
                : "bg-transparent hover:bg-gray-100"
            } font-medium w-full`}
          >
            <Wrench
              className={`${
                location.pathname === "/services"
                  ? "bg-blue-50 text-blue-700 "
                  : "bg-transparent hover:bg-gray-100"
              } `}
              size={18}
            />

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Services
            </span>
          </Link>

          <Link
            to="/bond"
            className={`flex items-center gap-2 px-2 py-2 rounded-lg ${
              location.pathname === "/bond"
                ? "bg-blue-50 text-blue-700"
                : "bg-transparent hover:bg-gray-100"
            } font-medium w-full`}
          >
            <Link2
              className={`${
                location.pathname === "/bond"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-transparent hover:bg-gray-100"
              }`}
              size={18}
            />

            <span className={`${openSideBar ? "hidden" : "block"}`}>Bond</span>
          </Link>

          <Link
            to="/company-kyc"
            className={`flex items-center gap-2 px-2 py-2 rounded-lg ${
              location.pathname === "/company-kyc"
                ? "bg-blue-50 text-blue-700"
                : "bg-transparent hover:bg-gray-100"
            } font-medium w-full`}
          >
            <ShieldCheck
              className={`${
                location.pathname === "/company-kyc"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-transparent hover:bg-gray-100"
              }`}
              size={18}
            />

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              Company KYC
            </span>
          </Link>

          {/* <Link
            to="/Setting"
            className={`flex items-center gap-2 px-2   py-2 rounded-lg ${
              location.pathname === "/Setting"
                ? "bg-blue-50 text-blue-700 "
                : "bg-transparent hover:bg-gray-100"
                } `}
              size={18}
            />

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              {" "}
              Services
            </span>
          </Link>

          <Link
            to="/bond"
            className={`flex items-center gap-2 px-2 py-2 rounded-lg ${location.pathname === "/bond"
              ? "bg-blue-50 text-blue-700"
              : "bg-transparent hover:bg-gray-100"
              } font-medium w-full`}
          >
            <Link2
              className={`${location.pathname === "/bond"
                ? "bg-blue-50 text-blue-700"
                : "bg-transparent hover:bg-gray-100"
                }`}
              size={18}
            />

            <span className={`${openSideBar ? "hidden" : "block"}`}>Bond</span>
          </Link>

          <Link
            to="/company-kyc"
            className={`flex items-center gap-2 px-2 py-2 rounded-lg ${location.pathname === "/company-kyc"
              ? "bg-blue-50 text-blue-700"
              : "bg-transparent hover:bg-gray-100"
              } font-medium w-full`}
          >
            <ShieldCheck
              className={`${location.pathname === "/company-kyc"
                ? "bg-blue-50 text-blue-700"
                : "bg-transparent hover:bg-gray-100"
                }`}
              size={18}
            />

            <span className={`${openSideBar ? "hidden" : "block"}`}>
              Company KYC
            </span>
          </Link>

          <Link
            to="/Setting"
            className={`flex items-center gap-2 px-2   py-2 rounded-lg ${location.pathname === "/Setting"
              ? "bg-blue-50 text-blue-700 "
              : "bg-transparent hover:bg-gray-100"
              } font-medium w-full`}
          >
            <Settings
              className={`${location.pathname === "/Setting"
                ? "bg-blue-50 text-blue-700 "
                : "bg-transparent hover:bg-gray-100"
                } `}
              size={18}
            />
            <span className={`${openSideBar ? "hidden" : "block"}`}>
              Settings
            </span>
          </Link> */}
          <Section
            label="Settings"
            icon={Settings}
            open={openSection === "Settings"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem
              label="Broadcasts"
              link="/Broadcasts"
              icon={MegaphoneIcon}
              openSideBar={openSideBar}
            />
            <SubItem
              label="Team Management"
              link="/TeamManagement"
              icon={Users}
              openSideBar={openSideBar}
            />
            <SubItem
              label="Blockchains"
              link="/Blockchains"
              icon={Network}
              openSideBar={openSideBar}
            />
            <SubItem
              label="Fees Schedule"
              link="/Fees-Schedule"
              icon={Percent}
              openSideBar={openSideBar}
            />
          </Section>
        </nav>

        <div className="mt-6 ">
          <div
            onClick={() => {
              console.log("lwlw");
            }}
            className="flex items-center gap-3 p-2 border rounded-xl hover:bg-gray-50 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-gray-300" />
            <div
              className={`flex flex-col text-sm ${
                openSideBar ? "hidden" : "block"
              }`}
            >
              <span className="font-medium text-gray-900">Olivia Rhyes</span>
              <span className="text-gray-500 text-xs">
                olivia@kaucus.comffffffffff
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 ${
          toggleSideBar ? "block" : "hidden"
        }`}
        onClick={() => setToggleSideBar(false)}
      ></div>
      <aside
        className={`bg-white border-r ${
          toggleSideBar ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-700 h-screen no-scrollbar flex flex-col p-4 overflow-y-auto select-none fixed top-0 left-0 z-50 lg:hidden w-[260px]`}
      >
        <div className="flex items-center gap-2  justify-between">
          <img src="/Kaucus1 LOGO.png" alt="logo" />

          <button onClick={() => setToggleSideBar(false)}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="#535862"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="px-2 py-1.5 h-[40px] border-2 rounded-lg my-5 flex items-center gap-2">
          <span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.5 17.5L14.5834 14.5833M16.6667 9.58333C16.6667 13.4954 13.4954 16.6667 9.58333 16.6667C5.67132 16.6667 2.5 13.4954 2.5 9.58333C2.5 5.67132 5.67132 2.5 9.58333 2.5C13.4954 2.5 16.6667 5.67132 16.6667 9.58333Z"
                stroke="#717680"
                stroke-width="1.66667"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search"
            className="w-full  text-sm border-0  focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <nav className="flex flex-col gap-3 text-gray-700 text-sm">
          <a
            href="/Home"
            className={`flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100  ${
              location.pathname === "/Home"
                ? "bg-[#EFF8FF] text-[#1570EF]"
                : "bg-transparent text-[#535862]"
            }`}
          >
            <Home size={18} /> Home
          </a>

          <a
            href="/listing"
            className={`flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 ${
              location.pathname === "/listing"
                ? "bg-[#EFF8FF] text-[#1570EF]"
                : "bg-transparent text-[#535862]"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.22656 11.9422C7.22656 13.0172 8.05156 13.8839 9.07656 13.8839H11.1682C12.0599 13.8839 12.7849 13.1255 12.7849 12.1922C12.7849 11.1755 12.3432 10.8172 11.6849 10.5839L8.32656 9.41719C7.66823 9.18385 7.22656 8.82552 7.22656 7.80885C7.22656 6.87552 7.95156 6.11719 8.84323 6.11719H10.9349C11.9599 6.11719 12.7849 6.98385 12.7849 8.05885"
                stroke={
                  location.pathname === "/listing" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 5V15"
                stroke={
                  location.pathname === "/listing" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 18.3327H7.5C3.33333 18.3327 1.66667 16.666 1.66667 12.4993V7.49935C1.66667 3.33268 3.33333 1.66602 7.5 1.66602H12.5C16.6667 1.66602 18.3333 3.33268 18.3333 7.49935V12.4993C18.3333 16.666 16.6667 18.3327 12.5 18.3327Z"
                stroke={
                  location.pathname === "/listing" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Listings
          </a>

          <Section
            label="Derivatives Module"
            icon={DerivativesIcon}
            open={openSection === "Derivatives Module"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem label="Trading Pairs" link="/Tradingpairs" />
            <SubItem label="Product Contract" link="/ProductContact" />
          </Section>

          <Section
            label="User Management"
            icon={UserManagementIcon}
            open={openSection === "User Management"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem label="All Users" link="/AllUsers" />
            <SubItem label="Flagged Users" link="FlaggedUsers" />
            <SubItem label="Permissions" link="Permissions" />
          </Section>

          <Section label="Exchange" icon={ChartLine} open={openSection === "Exchange"} toggle={toggle} openSideBar={openSideBar}>
            <SubItem label="Currencies and Assets" link="/exchange/currencies"/>
          </Section>

          <Link
            to={"/TradingMonitoring"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100
                    ${
                      location.pathname === "/TradingMonitoring"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                    `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke={
                    location.pathname === "/TradingMonitoring"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  d="M3.35 4.97435C2.29167 6.37435 1.66667 8.11602 1.66667 9.99935C1.66667 14.5993 5.4 18.3327 10 18.3327C14.6 18.3327 18.3333 14.5993 18.3333 9.99935C18.3333 5.39935 14.6 1.66602 10 1.66602"
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M4.16667 9.99935C4.16667 13.2243 6.775 15.8327 10 15.8327C13.225 15.8327 15.8333 13.2243 15.8333 9.99935C15.8333 6.77435 13.225 4.16602 10 4.16602"
                  stroke={
                    location.pathname === "/TradingMonitoring"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 13.3327C11.8417 13.3327 13.3333 11.841 13.3333 9.99935C13.3333 8.15768 11.8417 6.66602 10 6.66602"
                  stroke={
                    location.pathname === "/TradingMonitoring"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            Trading Monitoring
          </Link>

          <Link
            to={"/PrivateMarket"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100
                    ${
                      location.pathname === "/PrivateMarket"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                `}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18.3333 7.08268C18.3333 10.0743 15.9083 12.4993 12.9167 12.4993C12.775 12.4993 12.625 12.491 12.4833 12.4827C12.275 9.84102 10.1583 7.72434 7.51666 7.51601C7.50832 7.37434 7.5 7.22435 7.5 7.08268C7.5 4.09102 9.925 1.66602 12.9167 1.66602C15.9083 1.66602 18.3333 4.09102 18.3333 7.08268Z"
                stroke={
                  location.pathname === "/PrivateMarket" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M12.5 12.9167C12.5 15.9083 10.075 18.3333 7.08333 18.3333C4.09167 18.3333 1.66667 15.9083 1.66667 12.9167C1.66667 9.925 4.09167 7.5 7.08333 7.5C7.225 7.5 7.37499 7.50832 7.51666 7.51666C10.1583 7.72499 12.275 9.84168 12.4833 12.4833C12.4917 12.625 12.5 12.775 12.5 12.9167Z"
                stroke={
                  location.pathname === "/PrivateMarket" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M4.65833 1.66602H2.5C2.04167 1.66602 1.66667 2.04102 1.66667 2.49935V4.65768C1.66667 5.39935 2.56666 5.77434 3.09166 5.24934L5.24999 3.09101C5.76666 2.56601 5.4 1.66602 4.65833 1.66602Z"
                stroke={
                  location.pathname === "/PrivateMarket" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15.3417 18.3342H17.5C17.9583 18.3342 18.3333 17.9592 18.3333 17.5009V15.3425C18.3333 14.6009 17.4333 14.2259 16.9083 14.7509L14.75 16.9092C14.2333 17.4342 14.6 18.3342 15.3417 18.3342Z"
                stroke={
                  location.pathname === "/PrivateMarket" ? "#1570EF" : "#535862"
                }
                strokeWidth="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Private Market
          </Link>

          <Section
            label="Wallet & Treasury"
            icon={WalletIcon}
            open={openSection === "Wallet & Treasury"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem label="Overview" link="overview" />
            <SubItem label="Wallet Monitoring" link="WalletMonitoring" />
            <SubItem label="Fund Movement" link="fundMovement" />
          </Section>

          <Link
            to={"/TradingAnalytics"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100
                    ${
                      location.pathname === "/TradingAnalytics"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.83333 8.94922V11.6159"
                  stroke={
                    location.pathname === "/TradingAnalytics"
                      ? "#1570EF"
                      : "#535862"
                  }
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 7.5V13.0667"
                  stroke={
                    location.pathname === "/TradingAnalytics"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M14.1667 8.94922V11.6159"
                  stroke={
                    location.pathname === "/TradingAnalytics"
                      ? "#535862"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.5 18.3327H12.5C16.6667 18.3327 18.3333 16.666 18.3333 12.4993V7.49935C18.3333 3.33268 16.6667 1.66602 12.5 1.66602H7.5C3.33333 1.66602 1.66667 3.33268 1.66667 7.49935V12.4993C1.66667 16.666 3.33333 18.3327 7.5 18.3327Z"
                  stroke={
                    location.pathname === "/TradingAnalytics"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            Reports & Analytics
          </Link>

          <Link
            to={"/ApiDev"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100
                    ${
                      location.pathname === "/ApiDev"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 18.3327C14.6024 18.3327 18.3333 14.6017 18.3333 9.99935C18.3333 5.39698 14.6024 1.66602 10 1.66602C5.39763 1.66602 1.66667 5.39698 1.66667 9.99935C1.66667 14.6017 5.39763 18.3327 10 18.3327Z"
                  stroke={
                    location.pathname === "/ApiDev" ? "#1570EF" : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M7.23332 9.92549L8.60832 10.2671L7.81667 13.4672C7.63333 14.2172 7.99999 14.4671 8.63332 14.0255L12.95 11.0338C13.475 10.6672 13.4 10.2422 12.775 10.0838L11.4 9.74218L12.1917 6.54216C12.375 5.79216 12.0083 5.54218 11.375 5.98384L7.05833 8.97553C6.53333 9.3422 6.60832 9.76716 7.23332 9.92549Z"
                  stroke={
                    location.pathname === "/ApiDev" ? "#1570EF" : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            API & Developer
          </Link>

          <Link
            to={"/MarketMarker"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100
                    ${
                      location.pathname === "/MarketMarker"
                        ? "text-[#1570EF] bg-blue-50"
                        : ""
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.3083 1.79219L17.8083 4.79217C18.1 4.90883 18.3333 5.25883 18.3333 5.56716V8.33383C18.3333 8.79217 17.9583 9.16717 17.5 9.16717H2.5C2.04167 9.16717 1.66667 8.79217 1.66667 8.33383V5.56716C1.66667 5.25883 1.90001 4.90883 2.19167 4.79217L9.69167 1.79219C9.85834 1.72552 10.1417 1.72552 10.3083 1.79219Z"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.3333 18.3333H1.66667V15.8333C1.66667 15.375 2.04167 15 2.5 15H17.5C17.9583 15 18.3333 15.375 18.3333 15.8333V18.3333Z"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M3.33333 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M6.66667 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.3333 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M16.6667 14.9993V9.16602"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M0.833332 18.334H19.1667"
                  stroke={
                    location.pathname === "/MarketMarker"
                      ? "#1570EF"
                      : "#D1D5DB"
                  }
                  strokeWidth="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10 7.08398C10.6904 7.08398 11.25 6.52434 11.25 5.83398C11.25 5.14363 10.6904 4.58398 10 4.58398C9.30964 4.58398 8.75 5.14363 8.75 5.83398C8.75 6.52434 9.30964 7.08398 10 7.08398Z"
                  stroke="#535862"
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            Market Maker & Institutions
          </Link>

          <Link
            to={"/Documents"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100
                    ${
                      location.pathname === "/Documents"
                        ? "text-[#1570EF]  bg-blue-50"
                        : "bg-transparent"
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 18.3327H12.5C16.6667 18.3327 18.3333 16.666 18.3333 12.4993V7.49935C18.3333 3.33268 16.6667 1.66602 12.5 1.66602H7.5C3.33333 1.66602 1.66667 3.33268 1.66667 7.49935V12.4993C1.66667 16.666 3.33333 18.3327 7.5 18.3327Z"
                  stroke={
                    location.pathname === "/Documents" ? "#1570EF" : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.125 7.5H6.875"
                  stroke={
                    location.pathname === "/Documents" ? "#1570EF" : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.125 12.5H6.875"
                  stroke={
                    location.pathname === "/Documents" ? "#1570EF" : "#535862"
                  }
                  strokeWidth="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            Documents & Content
          </Link>

          <Link
            to={"/Message"}
            className={`flex items-center gap-2  p-2 rounded-lg hover:bg-gray-100
                    ${
                      location.pathname === "/Messaging"
                        ? "text-[#1570EF]  bg-blue-50"
                        : "bg-transparent"
                    }
                `}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.3333 5.20768V9.45766C18.3333 10.516 17.9833 11.4077 17.3583 12.0243C16.7417 12.6493 15.85 12.9993 14.7917 12.9993V14.5077C14.7917 15.0743 14.1583 15.416 13.6917 15.0993L12.8833 14.566C12.9583 14.3077 12.9917 14.0243 12.9917 13.7243V10.3327C12.9917 8.6327 11.8583 7.49935 10.1583 7.49935H4.5C4.38333 7.49935 4.275 7.5077 4.16667 7.51603V5.20768C4.16667 3.08268 5.58333 1.66602 7.70834 1.66602H14.7917C16.9167 1.66602 18.3333 3.08268 18.3333 5.20768Z"
                  stroke={
                    location.pathname === "/Messaging" ? "#1570EF" : "#535862"
                  }
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M12.9917 10.3334V13.725C12.9917 14.025 12.9583 14.3083 12.8833 14.5667C12.575 15.7917 11.5583 16.5583 10.1583 16.5583H7.89167L5.375 18.2333C5 18.4917 4.5 18.2167 4.5 17.7667V16.5583C3.65 16.5583 2.94167 16.275 2.45 15.7833C1.95 15.2833 1.66667 14.575 1.66667 13.725V10.3334C1.66667 8.75002 2.65 7.65835 4.16667 7.51668C4.275 7.50835 4.38333 7.5 4.5 7.5H10.1583C11.8583 7.5 12.9917 8.63335 12.9917 10.3334Z"
                  stroke={
                    location.pathname === "/Messaging" ? "#1570EF" : "#535862"
                  }
                  stroke-width="1.5"
                  stroke-miterlimit="10"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            Messaging
          </Link>
          <hr />
          <Link
            to="/dashboard/Admin"
            className={`flex items-center gap-2 px-2  py-2 rounded-lg ${
              location.pathname === "/dashboard/Admin"
                ? "bg-blue-50 text-blue-700 "
                : "bg-transparent hover:bg-gray-100"
            } font-medium`}
          >
            <span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 18.3327H12.5C16.6667 18.3327 18.3333 16.666 18.3333 12.4993V7.49935C18.3333 3.33268 16.6667 1.66602 12.5 1.66602H7.5C3.33333 1.66602 1.66667 3.33268 1.66667 7.49935V12.4993C1.66667 16.666 3.33333 18.3327 7.5 18.3327Z"
                  stroke={
                    location.pathname === "/dashboard/Admin"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <path
                  d="M6.10833 12.0758L8.09167 9.50078C8.375 9.13411 8.9 9.06745 9.26667 9.35078L10.7917 10.5508C11.1583 10.8341 11.6833 10.7674 11.9667 10.4091L13.8917 7.92578"
                  stroke={
                    location.pathname === "/dashboard/Admin"
                      ? "#1570EF"
                      : "#535862"
                  }
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Admin Activity
          </Link>

          <Link
            to="/services"
            className={`flex items-center gap-2 px-2  py-2 rounded-lg ${
              location.pathname === "/services"
                ? "bg-blue-50 text-blue-700 "
                : "bg-transparent hover:bg-gray-100"
            } font-medium`}
          >
            <Wrench size={18} /> Services
          </Link>

          <Link
            to="/bond"
            className={`flex items-center gap-2 px-2 py-2 rounded-lg ${
              location.pathname === "/bond"
                ? "bg-blue-50 text-blue-700"
                : "bg-transparent hover:bg-gray-100"
            } font-medium`}
          >
            <Link2 size={18} /> Bond
          </Link>

          <Link
            to="/company-kyc"
            className={`flex items-center gap-2 px-2 py-2 rounded-lg ${
              location.pathname === "/company-kyc"
                ? "bg-blue-50 text-blue-700"
                : "bg-transparent hover:bg-gray-100"
            } font-medium`}
          >
            <ShieldCheck size={18} /> Company KYC
          </Link>

          {/* <Link
            to="/Setting"
            className={`flex items-center gap-2 px-2  py-2 rounded-lg ${
              location.pathname === "/Setting"
                ? "bg-blue-50 text-blue-700 "
                : "bg-transparent hover:bg-gray-100"
              } font-medium`}
          >
            <Link2 size={18} /> Bond
          </Link>


          <Link
            to="/company-kyc"
            className={`flex items-center gap-2 px-2 py-2 rounded-lg ${location.pathname === "/company-kyc"
              ? "bg-blue-50 text-blue-700"
              : "bg-transparent hover:bg-gray-100"
              } font-medium`}
          >
            <ShieldCheck size={18} /> Company KYC
          </Link>

          <Link
            to="/Setting"
            className={`flex items-center gap-2 px-2  py-2 rounded-lg ${location.pathname === "/Setting"
              ? "bg-blue-50 text-blue-700 "
              : "bg-transparent hover:bg-gray-100"
              } font-medium`}
          >
            <Settings size={18} /> Settings
          </Link> */}
          <Section
            label="Settings"
            icon={Settings}
            open={openSection === "Settings"}
            toggle={toggle}
            openSideBar={openSideBar}
          >
            <SubItem label="Broadcasts" link="/Broadcasts" />
            <SubItem label="Team Management" link="/TeamManagement" />
            <SubItem label="Blockchains" link="/Blockchains" />
            <SubItem label="Fees Schedule" link="/Fees-Schedule" />
          </Section>
        </nav>

        <div className="mt-auto ">
          <div
            className="flex items-center gap-3 p-2 border rounded-xl hover:bg-gray-50 cursor-pointer"
            onClick={() => {
              logout();
            }}
          >
            <div className="w-10 h-10 rounded-full bg-gray-300" />
            <div className="flex flex-col text-sm">
              <span className="font-medium text-gray-900">Oliviasss Rhye</span>
              <span className="text-gray-500 text-xs">olivia@kaucus.com</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
