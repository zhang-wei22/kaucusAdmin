"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useAllUsersDetailsStore } from "../UserManagement/models/AllUserDetailsStore";
import type { CompanyService } from './models/AllUserDetails.types';
import {
  ENABLE_COMPANY_SERVICE,
  GET_ALL_COMPANY_SERVICES
} from "./models/companyServiceApi";
import { useLogin } from "@/features/auth/login/model";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Link, useParams } from "react-router-dom";
import { GET_USER_BY_UID, DELETE_USER_LABEL, UPDATE_LABEL_VALUE } from "@/entities/user/api/userApi";
import AddLabelModal from "@/components/ui/AddLabelModal";
import type { Label } from "@/entities/user/lib/user.types";

interface UserCardType {
  name: string;
  amount: string;
}

interface LoadCardTypes {
  icon: ReactNode;
  name: string;
}

interface PrimaryTab {
  id: string;
  label: string;
}

interface SecondaryTab {
  id: string;
  label: string;
}

export default function UserDetailsPageV2() {
  const [primaryTab, setPrimaryTab] = useState("user-profile");
  const [secondaryTab, setSecondaryTab] = useState("profile");
  const [userData, setUserData] = useState<any>(null);
  const [labels, setLabels] = useState<Label[]>([]);
  const [showAddLabelModal, setShowAddLabelModal] = useState(false);
  const [services, setServices] = useState<CompanyService[]>([]);
  const [servicesLoading, setServicesLoading] = useState(false);

  const { id } = useParams();

  const { getUserById } = useLogin();

  const { setUser, setLoading } = useAllUsersDetailsStore();

  const handleEnableService = async (
    companyId: string,
    serviceId: string
  ) => {
    try {
      await ENABLE_COMPANY_SERVICE({
        company_id: companyId,
        service_id: serviceId,
      });

      const updatedServices = await GET_ALL_COMPANY_SERVICES();
      if (updatedServices) {
        setServices(updatedServices);
      }
    } catch (error) {
      console.error("Enable service failed:", error);
    }
  };



  // Primary tabs (two-level structure)
  const primaryTabs: PrimaryTab[] = [
    { id: "user-profile", label: "User profile" },
    { id: "view-services", label: "View services" },
    { id: "kyc", label: "KYC" },
    { id: "balance", label: "Balance" },
    { id: "open-orders", label: "Open orders" },
    { id: "history", label: "History" },
  ];

  // Secondary tabs - context dependent
  const secondaryTabsByPrimary: Record<string, SecondaryTab[]> = {
    "user-profile": [],
    kyc: [
      { id: "profile", label: "Profile" },
      { id: "document", label: "Document" },
    ],
    balance: [],
    "open-orders": [],
    history: [
      { id: "trades", label: "Trades" },
      { id: "orders", label: "Orders" },
    ],
    "view-services": [],
  };

  const currentSecondaryTabs = secondaryTabsByPrimary[primaryTab] || [];

  const UserCard: UserCardType[] = [
    { name: "Total Wallet Balance", amount: "₦1,845,000" },
    { name: "Available Balance", amount: "₦1,845,000" },
    { name: "Locked Balance (Margin)", amount: "₦1,845,000" },
    { name: "Wallet Currencies", amount: "NGN · USDT · BTC · ETH · EGAX" },
    { name: "Open Positions", amount: "00.00" },
    { name: "Total Trades Executed", amount: "58 trades" },
    { name: "Average Trade Size", amount: "₦1,845,000" },
    { name: "Total Trading Volume", amount: "₦1,845,000" },
    { name: "Max Leverage Used", amount: "40x" },
  ];

  const LoadCardDetails: LoadCardTypes[] = [
    {
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="20" cy="20" r="20" fill="#F5F8FF" />
          <path
            d="M23.1425 12.5H16.8575C14.1275 12.5 12.5 14.1275 12.5 16.8575V23.135C12.5 25.8725 14.1275 27.5 16.8575 27.5H23.135C25.865 27.5 27.4925 25.8725 27.4925 23.1425V16.8575C27.5 14.1275 25.8725 12.5 23.1425 12.5ZM23.75 23.9375H16.25C15.9425 23.9375 15.6875 23.6825 15.6875 23.375C15.6875 23.0675 15.9425 22.8125 16.25 22.8125H23.75C24.0575 22.8125 24.3125 23.0675 24.3125 23.375C24.3125 23.6825 24.0575 23.9375 23.75 23.9375ZM23.75 20.5625H16.25C15.9425 20.5625 15.6875 20.3075 15.6875 20C15.6875 19.6925 15.9425 19.4375 16.25 19.4375H23.75C24.0575 19.4375 24.3125 19.6925 24.3125 20C24.3125 20.3075 24.0575 20.5625 23.75 20.5625ZM23.75 17.1875H16.25C15.9425 17.1875 15.6875 16.9325 15.6875 16.625C15.6875 16.3175 15.9425 16.0625 16.25 16.0625H23.75C24.0575 16.0625 24.3125 16.3175 24.3125 16.625C24.3125 16.9325 24.0575 17.1875 23.75 17.1875Z"
            fill="#25272C"
          />
        </svg>
      ),
      name: "Load this card with details",
    },
    {
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="20" cy="20" r="20" fill="#F5F8FF" />
          <path
            d="M23.1425 12.5H16.8575C14.1275 12.5 12.5 14.1275 12.5 16.8575V23.135C12.5 25.8725 14.1275 27.5 16.8575 27.5H23.135C25.865 27.5 27.4925 25.8725 27.4925 23.1425V16.8575C27.5 14.1275 25.8725 12.5 23.1425 12.5ZM23.75 23.9375H16.25C15.9425 23.9375 15.6875 23.6825 15.6875 23.375C15.6875 23.0675 15.9425 22.8125 16.25 22.8125H23.75C24.0575 22.8125 24.3125 23.0675 24.3125 23.375C24.3125 23.6825 24.0575 23.9375 23.75 23.9375ZM23.75 20.5625H16.25C15.9425 20.5625 15.6875 20.3075 15.6875 20C15.6875 19.6925 15.9425 19.4375 16.25 19.4375H23.75C24.0575 19.4375 24.3125 19.6925 24.3125 20C24.3125 20.3075 24.0575 20.5625 23.75 20.5625ZM23.75 17.1875H16.25C15.9425 17.1875 15.6875 16.9325 15.6875 16.625C15.6875 16.3175 15.9425 16.0625 16.25 16.0625H23.75C24.0575 16.0625 24.3125 16.3175 24.3125 16.625C24.3125 16.9325 24.0575 17.1875 23.75 17.1875Z"
            fill="#25272C"
          />
        </svg>
      ),
      name: "Load this card with details",
    },
    {
      icon: (
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="20" cy="20" r="20" fill="#F5F8FF" />
          <path
            d="M23.1425 12.5H16.8575C14.1275 12.5 12.5 14.1275 12.5 16.8575V23.135C12.5 25.8725 14.1275 27.5 16.8575 27.5H23.135C25.865 27.5 27.4925 25.8725 27.4925 23.1425V16.8575C27.5 14.1275 25.8725 12.5 23.1425 12.5ZM23.75 23.9375H16.25C15.9425 23.9375 15.6875 23.6825 15.6875 23.375C15.6875 23.0675 15.9425 22.8125 16.25 22.8125H23.75C24.0575 22.8125 24.3125 23.0675 24.3125 23.375C24.3125 23.6825 24.0575 23.9375 23.75 23.9375ZM23.75 20.5625H16.25C15.9425 20.5625 15.6875 20.3075 15.6875 20C15.6875 19.6925 15.9425 19.4375 16.25 19.4375H23.75C24.0575 19.4375 24.3125 19.6925 24.3125 20C24.3125 20.3075 24.0575 20.5625 23.75 20.5625ZM23.75 17.1875H16.25C15.9425 17.1875 15.6875 16.9325 15.6875 16.625C15.6875 16.3175 15.9425 16.0625 16.25 16.0625H23.75C24.0575 16.0625 24.3125 16.3175 24.3125 16.625C24.3125 16.9325 24.0575 17.1875 23.75 17.1875Z"
            fill="#25272C"
          />
        </svg>
      ),
      name: "Load this card with details",
    },
  ];

  useEffect(() => {
    const fetchUser = async () => {
      console.log("🔍 [AllUsersDetail] Fetching user with UID:", id);
      const response = await GET_USER_BY_UID({ uid: id?.toString()! });
      console.log("🔍 [AllUsersDetail] Response from GET_USER_BY_UID:", response);
      console.log("🔍 [AllUsersDetail] Response type:", typeof response);
      console.log("🔍 [AllUsersDetail] Response is object?", response && typeof response === "object");

      if (response && typeof response === "object") {
        console.log("✅ [AllUsersDetail] Setting userData:", {
          uid: response.uid,
          email: response.email,
          role: response.role,
          level: response.level,
        });
        setUserData(response);

        // Populate labels from the API response
        if (response.labels && Array.isArray(response.labels)) {
          console.log("✅ [AllUsersDetail] Setting labels from API:", response.labels);
          setLabels(response.labels);
        }
      } else {
        console.warn("⚠️ [AllUsersDetail] Invalid response, not setting userData");
      }
      try {
        setLoading(true);
        const response = await getUserById(id!.toString());
        setUser(response);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  useEffect(() => {
    const tabs = secondaryTabsByPrimary[primaryTab];
    if (tabs?.length) {
      setSecondaryTab(tabs[0].id);
    } else {
      setSecondaryTab("");
    }
  }, [primaryTab]);

  useEffect(() => {
    const loadServices = async () => {
      setServicesLoading(true);
      try {
        const data = await GET_ALL_COMPANY_SERVICES();
        if (data) {
          setServices(data);
        }
      } finally {
        setServicesLoading(false);
      }
    };

    if (primaryTab === "view-services") {
      loadServices();
    }
  }, [primaryTab]);




  // Helper function to reset secondary tab when primary tab changes
  const handlePrimaryTabChange = (tabId: string) => {
    setPrimaryTab(tabId);
    setSecondaryTab(secondaryTabsByPrimary[tabId]?.[0]?.id || "");
  };

  // Handler for adding a new label
  const handleLabelAdded = (newLabel: Label) => {
    setLabels((prevLabels) => [...prevLabels, newLabel]);
  };

  // Handler for deleting a label
  const handleDeleteLabel = async (labelKey: string) => {
    const success = await DELETE_USER_LABEL(userData?.uid, labelKey);
    if (success) {
      setLabels((prevLabels) =>
        prevLabels.filter((label) => label.key !== labelKey)
      );
      console.log(`✅ Label ${labelKey} deleted successfully`);
    } else {
      console.error(`❌ Failed to delete label ${labelKey}`);
    }
  };

  // Handler for updating a label value
  const handleUpdateLabelValue = async (labelKey: string, newValue: string) => {
    const updatedLabel = await UPDATE_LABEL_VALUE(userData?.uid, labelKey, newValue);
    if (updatedLabel) {
      setLabels((prevLabels) =>
        prevLabels.map((label) =>
          label.key === labelKey ? { ...label, value: newValue } : label
        )
      );
      console.log(`✅ Label ${labelKey} updated to ${newValue}`);
    } else {
      console.error(`❌ Failed to update label ${labelKey}`);
    }
  };

  // Debug logging
  console.log("🔍 [Render] userData state:", userData);
  console.log("🔍 [Render] Displaying name:", userData?.username || "FALLBACK: Kelly Handsome");
  console.log("🔍 [Render] Displaying email:", userData?.email || "FALLBACK: marco@marcokelly.co");
  console.log("🔍 [Render] Displaying UID:", userData?.uid || "FALLBACK: ID2B5DB34981");

  return (
    <div className="w-full py-4 md:py-[32px] bg-white text-gray-900">
      {/* Breadcrumb Navigation */}
      <div className="px-3 md:px-[32px] mb-6">
        <nav className="text-xs text-gray-500 font-medium">
          <Link
            to="/AllUsers"
            className="hover:text-gray-700 transition-colors"
          >
            Users
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">User Directory</span>
        </nav>
      </div>

      {/* Header Section */}
      <div className="px-3 md:px-[32px] mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Directory</h1>
          <p className="text-base text-gray-600 mt-2">
            View, verify, and manage all users across the Kaucus platform
          </p>
        </div>
      </div>

      {/* User Profile Card */}
      <div className="bg-white rounded-lg mx-3 md:mx-[32px] border border-gray-200 p-4 md:p-6 mb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <img
              src="https://i.pravatar.cc/100"
              className="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {userData?.username || "Kelly Handsome"}
              </h2>
              <p className="text-gray-500 text-sm">{userData?.email || "marco@marcokelly.co"}</p>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full ml-2 ${userData?.state === "active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
              {userData?.state ? userData.state.charAt(0).toUpperCase() + userData.state.slice(1) : "Active"}
            </span>
          </div>

          <div className="flex gap-3">
            <Button variant="outline">
              Suspend User
            </Button>
            <Button variant="outline">
              Flag User
            </Button>
          </div>
        </div>
      </div>

      {/* Primary Tabs */}
      <div className="px-3 md:px-[32px] mb-6">
        <div className="border-b border-gray-200">
          <div className="flex gap-8 overflow-x-auto">
            {primaryTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handlePrimaryTabChange(tab.id)}
                className={`py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${primaryTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                // className={`py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${primaryTab === tab.id
                //   ? "border-blue-600 text-blue-600"
                //   : "border-transparent text-gray-600 hover:text-gray-900"
                //   }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Secondary Tabs */}
      {currentSecondaryTabs.length > 0 && (
        <div className="px-3 md:px-[32px] mb-6">
          <div className="border-b border-gray-200">
            <div className="flex gap-8 overflow-x-auto">
              {currentSecondaryTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSecondaryTab(tab.id)}
                  className={`py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${secondaryTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Content Section */}
      <main className="px-3 md:px-[32px]">
        {primaryTab === "user-profile" && (
          <div>
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: account summary */}
              <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{userData?.email || "business@contixs.com"}</h2>
                    <p className="text-xs text-gray-500 mt-1">
                      Last activity: {userData?.updated_at || "2026-01-05 13:03:50"}
                    </p>
                  </div>

                  <Button variant="outline" className="w-fit">
                    Edit
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
                  <div>
                    <p className="text-gray-500 mb-2">UID</p>
                    <p className="font-medium text-gray-900">{userData?.uid || "ID2B5DB34981"}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-2">Created at</p>
                    <p className="font-medium text-gray-900">{userData?.created_at || "2026-01-05 13:03:50"}</p>
                  </div>
                </div>
              </div>

              {/* Right: level + settings */}
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-sm font-semibold mb-4">Level: {userData?.level || 3}</h3>

                  <div className="space-y-5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-gray-900">Email verification</p>
                        <p className="text-xs text-gray-500">Confirm the email</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-gray-900">Phone verification</p>
                        <p className="text-xs text-gray-500">Confirm the phone</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-gray-900">Residence verification</p>
                        <p className="text-xs text-gray-500">Confirm the profile</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-gray-900">Residence verification</p>
                        <p className="text-xs text-gray-500">Confirm the document</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-sm font-semibold mb-4">Setting</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 mb-2">Status</p>
                      <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-gray-300">
                        <option selected={userData?.state === "active"}>Active</option>
                        <option selected={userData?.state === "suspended"}>Suspended</option>
                        <option selected={userData?.state === "frozen"}>Frozen</option>
                      </select>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-2">Referral UID</p>
                      <input
                        type="text"
                        value={userData?.referral_uid || ""}
                        className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-gray-300"
                        placeholder=""
                      />
                    </div>
                    <div>
                      <p className="text-gray-500 mb-2">Role</p>
                      <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-gray-300">
                        <option selected={userData?.role === "member"}>member</option>
                        <option selected={userData?.role === "superadmin"}>superadmin</option>
                        <option selected={userData?.role === "admin"}>admin</option>
                        <option selected={userData?.role === "broker"}>broker</option>
                      </select>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-2">Fee group</p>
                      <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-gray-300">
                        <option value="">Select fee group</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-4 text-sm space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-gray-400">Authorization 2FA</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-medium text-gray-700">Disabled</p>
                      <Switch />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Labels Section - Full Width */}
            <section className="mt-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold">Labels</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAddLabelModal(true)}
                  >
                    Add new
                  </Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {labels.length > 0 ? (
                    labels.map((label, index) => (
                      <div
                        key={`${label.key}-${label.value}-${index}`}
                        className="group relative"
                      >
                        <Badge
                          variant="default"
                          size="lg"
                          className="flex items-center gap-2 rounded-full cursor-pointer hover:opacity-80 transition-opacity"
                          title={`${label.key}: ${label.value}`}
                        >
                          <span className="whitespace-nowrap">
                            {label.key}:{label.value}
                          </span>
                        </Badge>

                        {/* Action buttons on hover */}
                        <div className="absolute -top-10 left-0 bg-white border border-gray-200 rounded-lg shadow-md p-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap flex gap-2 z-10">
                          <select
                            defaultValue={label.value}
                            onChange={(e) => {
                              if (e.target.value !== label.value) {
                                handleUpdateLabelValue(label.key, e.target.value);
                              }
                            }}
                            className="text-xs px-2 py-1 border border-gray-200 rounded bg-white hover:border-blue-500 focus:outline-none focus:border-blue-500"
                            title="Update label value"
                          >
                            <option value="pending">pending</option>
                            <option value="verified">verified</option>
                            <option value="rejected">rejected</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => handleDeleteLabel(label.key)}
                            className="inline-flex h-6 w-6 items-center justify-center rounded bg-red-100 hover:bg-red-200 transition-colors"
                            aria-label={`Delete label ${label.key}`}
                            title="Delete label"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 12 12"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M9 3L3 9M3 3L9 9"
                                stroke="#dc2626"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">No labels assigned</p>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}



        {primaryTab === "view-services" && (
          <>
            {/* Loading state */}
            {servicesLoading && (
              <div className="py-16 text-center text-gray-500">
                Loading services...
              </div>
            )}

            {/* Empty state */}
            {!servicesLoading && services.length === 0 && (
              <div className="py-16 text-center text-gray-500">
                No services found
              </div>
            )}

            {/* Loaded state */}
            {!servicesLoading && services.length > 0 && (
              <ul className="space-y-4">
                {services.map(({ company_service, company, service, plan }) => (
                  <li
                    key={company_service.id}
                    className="p-5 border rounded-md flex flex-col gap-4"
                  >
                    {/* Company Header */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h3 className="text-lg font-bold text-gray-800 truncate">
                        {company.name}
                      </h3>
                      {company.website && (
                        <a
                          href={`https://${company.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 text-sm hover:underline truncate"
                        >
                          {company.website}
                        </a>
                      )}
                    </div>

                    {/* Service Info */}
                    <div className="space-y-1">
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">Service:</span> {service.name}{" "}
                        <span className="text-xs text-gray-500">({service.code})</span>
                      </p>
                      <p className="text-sm text-gray-700 line-clamp-3">
                        <span className="font-semibold">Description:</span>{" "}
                        {service.description}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">Status:</span>{" "}
                        {company_service.status}
                      </p>
                    </div>

                    {/* Plan & Dates */}
                    <div className="flex flex-col gap-1 text-sm text-gray-700">
                      <div>
                        <span className="font-semibold">Plan:</span>{" "}
                        {plan.plan_name}{" "}
                        <span className="text-gray-500">
                          ({plan.fee_amount} {plan.currency} / {plan.billing_cycle})
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Start:</span>{" "}
                        {new Date(company_service.started_at).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-semibold">Expires:</span>{" "}
                        {new Date(company_service.expires_at).toLocaleDateString()}
                      </div>
                    </div>

                    {/* Enable Button */}
                    <button
                      disabled={
                        servicesLoading || company_service.status === "active"
                      }
                      onClick={() =>
                        handleEnableService(company.id, service.id)
                      }
                      className={`self-end w-[160px] px-4 py-2 text-sm font-medium rounded-md transition
                ${servicesLoading || company_service.status === "active"
                          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                        }
              `}
                    >
                      {servicesLoading
                        ? "Processing..."
                        : company_service.status === "active"
                          ? "Service Active"
                          : "Activate Service"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}


        {primaryTab === "kyc" && secondaryTab === "profile" && (
          <section className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm min-w-[800px]">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium">First name</th>
                    <th className="py-3 px-4 text-left font-medium">Last name</th>
                    <th className="py-3 px-4 text-left font-medium">Address</th>
                    <th className="py-3 px-4 text-left font-medium">State</th>
                    <th className="py-3 px-4 text-left font-medium">Date</th>
                    <th className="py-3 px-4 text-left font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} className="py-16 px-4 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-14 h-14 rounded-lg bg-gray-100" />
                        <p>No Data</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {primaryTab === "kyc" && secondaryTab === "document" && (
          <section className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="py-16 px-4 text-center text-gray-500">
              <div className="flex flex-col items-center justify-center gap-3">
                <div className="w-14 h-14 rounded-lg bg-gray-100" />
                <p>No Data</p>
              </div>
            </div>
          </section>
        )}

        {primaryTab === "balance" && (
          <section>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {UserCard.map((cardItem, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 flex flex-col gap-4 justify-between border border-gray-200 rounded-lg"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-gray-700 font-semibold text-sm">
                      {cardItem.name}
                    </h3>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9.99984 10.833C10.4601 10.833 10.8332 10.4599 10.8332 9.99967C10.8332 9.53944 10.4601 9.16634 9.99984 9.16634C9.5396 9.16634 9.1665 9.53944 9.1665 9.99967C9.1665 10.4599 9.5396 10.833 9.99984 10.833Z"
                          stroke="currentColor"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.99984 4.99967C10.4601 4.99967 10.8332 4.62658 10.8332 4.16634C10.8332 3.7061 10.4601 3.33301 9.99984 3.33301C9.5396 3.33301 9.1665 3.7061 9.1665 4.16634C9.1665 4.62658 9.5396 4.99967 9.99984 4.99967Z"
                          stroke="currentColor"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.99984 16.6663C10.4601 16.6663 10.8332 16.2932 10.8332 15.833C10.8332 15.3728 10.4601 14.9997 9.99984 14.9997C9.5396 14.9997 9.1665 15.3728 9.1665 15.833C9.1665 16.2932 9.5396 16.6663 9.99984 16.6663Z"
                          stroke="currentColor"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      {cardItem.amount}
                    </h4>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LoadCardDetails.map((cardItem, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 flex flex-col gap-4 items-center text-center justify-center border border-gray-200 rounded-lg min-h-[160px]"
                >
                  <div>
                    <h5 className="text-gray-700 font-semibold">
                      {cardItem.icon}
                    </h5>
                  </div>

                  <div>
                    <h5 className="text-base text-gray-700 font-semibold">
                      {cardItem.name}
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {primaryTab === "open-orders" && (
          <section className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm min-w-[1000px]">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium">Order ID</th>
                    <th className="py-3 px-4 text-left font-medium">Market</th>
                    <th className="py-3 px-4 text-left font-medium">Type</th>
                    <th className="py-3 px-4 text-left font-medium">Amount</th>
                    <th className="py-3 px-4 text-left font-medium">Executed</th>
                    <th className="py-3 px-4 text-left font-medium">Price</th>
                    <th className="py-3 px-4 text-left font-medium">Side</th>
                    <th className="py-3 px-4 text-left font-medium">Created</th>
                    <th className="py-3 px-4 text-left font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={9} className="py-16 px-4 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-14 h-14 rounded-lg bg-gray-100" />
                        <p>No Data</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-2 px-4 py-4 text-gray-500 text-sm">
              <button className="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50">
                {"<"}
              </button>
              <span className="px-3 py-1.5 border border-gray-300 rounded-md bg-gray-100 text-gray-700">
                1
              </span>
              <button className="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50">
                {">"}
              </button>
            </div>
          </section>
        )}

        {primaryTab === "history" && secondaryTab === "trades" && (
          <section className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm min-w-[1100px]">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium">Trade ID</th>
                    <th className="py-3 px-4 text-left font-medium">Maker order email</th>
                    <th className="py-3 px-4 text-left font-medium">Taker order email</th>
                    <th className="py-3 px-4 text-left font-medium">Marker UID</th>
                    <th className="py-3 px-4 text-left font-medium">Taker UID</th>
                    <th className="py-3 px-4 text-left font-medium">Market</th>
                    <th className="py-3 px-4 text-left font-medium">Price</th>
                    <th className="py-3 px-4 text-left font-medium">Amount</th>
                    <th className="py-3 px-4 text-left font-medium">Total</th>
                    <th className="py-3 px-4 text-left font-medium">Side</th>
                    <th className="py-3 px-4 text-left font-medium">Trade time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={11} className="py-16 px-4 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-14 h-14 rounded-lg bg-gray-100" />
                        <p>No Data</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-2 px-4 py-4 text-gray-500 text-sm">
              <button className="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50">
                {"<"}
              </button>
              <span className="px-3 py-1.5 border border-gray-300 rounded-md bg-gray-100 text-gray-700">
                1
              </span>
              <button className="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50">
                {">"}
              </button>
            </div>
          </section>
        )}

        {primaryTab === "history" && secondaryTab === "orders" && (
          <section className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm min-w-[1000px]">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium">Order ID</th>
                    <th className="py-3 px-4 text-left font-medium">Market</th>
                    <th className="py-3 px-4 text-left font-medium">Type</th>
                    <th className="py-3 px-4 text-left font-medium">Amount</th>
                    <th className="py-3 px-4 text-left font-medium">Executed</th>
                    <th className="py-3 px-4 text-left font-medium">Price</th>
                    <th className="py-3 px-4 text-left font-medium">Side</th>
                    <th className="py-3 px-4 text-left font-medium">Created</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={8} className="py-16 px-4 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center gap-3">
                        <div className="w-14 h-14 rounded-lg bg-gray-100" />
                        <p>No Data</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-2 px-4 py-4 text-gray-500 text-sm">
              <button className="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50">
                {"<"}
              </button>
              <span className="px-3 py-1.5 border border-gray-300 rounded-md bg-gray-100 text-gray-700">
                1
              </span>
              <button className="px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50">
                {">"}
              </button>
            </div>
          </section>
        )}

        {/* Default placeholder for any unimplemented secondary tabs */}
        {primaryTab !== "user-profile" &&
          currentSecondaryTabs.length > 0 &&
          !currentSecondaryTabs.some((t) => t.id === secondaryTab) && (
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <p className="text-gray-500">Content coming soon</p>
            </div>
          )}
      </main>

      {/* Add Label Modal */}
      {showAddLabelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <AddLabelModal
            onClose={() => setShowAddLabelModal(false)}
            onLabelAdded={handleLabelAdded}
            userUid={userData?.uid || ""}
            existingLabels={labels}
          />
        </div>
      )}

    </div>
  );
}