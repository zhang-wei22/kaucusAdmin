import { useEffect, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Link, useParams } from "react-router-dom";
import { GET_USER_BY_UID } from "@/entities/user/api/userApi";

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

interface Label {
  key: string;
  value: string;
}

export default function UserDetailsPageV2() {
  const [primaryTab, setPrimaryTab] = useState("user-profile");
  const [secondaryTab, setSecondaryTab] = useState("profile");
  const [userData, setUserData] = useState<any>(null);
  const [labels, setLabels] = useState<Label[]>([
    { key: "email", value: "verified" },
    { key: "kyc", value: "pending" },
    { key: "account", value: "flagged" },
  ]);
  const { id } = useParams();

  // Primary tabs (two-level structure)
  const primaryTabs: PrimaryTab[] = [
    { id: "user-profile", label: "User profile" },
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
      } else {
        console.warn("⚠️ [AllUsersDetail] Invalid response, not setting userData");
      }
    };

    fetchUser();
  }, [id]);

  // Helper function to reset secondary tab when primary tab changes
  const handlePrimaryTabChange = (tabId: string) => {
    setPrimaryTab(tabId);
    setSecondaryTab(secondaryTabsByPrimary[tabId]?.[0]?.id || "");
  };

  // Helper function to remove a label by index
  const handleRemoveLabel = (index: number) => {
    setLabels((prevLabels) => prevLabels.filter((_, i) => i !== index));
  };

  // Helper function to add back the default email:verified label
  const handleAddNewLabel = () => {
    const emailVerifiedExists = labels.some(
      (label) => label.key === "email" && label.value === "verified"
    );

    if (!emailVerifiedExists) {
      setLabels((prevLabels) => [...prevLabels, { key: "email", value: "verified" }]);
    }
  };

  // Debug logging
  console.log("🔍 [Render] userData state:", userData);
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
                  <Button variant="outline" size="sm" onClick={handleAddNewLabel}>
                    Add new
                  </Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {labels.length > 0 ? (
                    labels.map((label, index) => (
                      <Badge
                        key={`${label.key}-${label.value}-${index}`}
                        variant="default"
                        size="lg"
                        className="flex items-center gap-2 rounded-full"
                      >
                        <span className="whitespace-nowrap">
                          {label.key}:{label.value}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveLabel(index)}
                          className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors"
                          aria-label={`Remove label ${label.key}:${label.value}`}
                        >
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 12 12"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M9 3L3 9M3 3L9 9"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">No labels added</p>
                  )}
                </div>
              </div>
            </section>
          </div>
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
    </div>
  );
}
