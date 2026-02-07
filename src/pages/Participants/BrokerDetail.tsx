import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Users,
  Globe,
  DollarSign,
  Server,
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  BarChart3,
  UserPlus,
  LogIn,
  Activity,
  Eye,
  Settings,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  StatusBadge,
  getStatusVariant,
  getLicenseStatusLabel,
} from "@/components/ui/status-badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  mockApi,
  type Participant,
  type BrokerUser,
  type ChartDataPoint,
} from "@/lib/mock-data";
import { LIST_DEPOSITS } from "@/features/deposit/lib/depositApi";
import { LIST_WITHDRAWS } from "@/features/withdraws/lib/withdrawsApi";
import type { Deposit } from "@/features/deposit/lib/deposit.types";
import type { Withdraw } from "@/features/withdraws/lib/withdraws.types";
import {
  GET_BROKER_INSTITUTION,
  LIST_BROKER_USERS,
} from "@/features/brokerDetail";
import type { BrokerInstitution } from "@/features/brokerDetail";
import {
  GET_INSTITUTION_SERVICES,
  GET_PLATFORM_CONFIG,
} from "@/features/servicePlans/lib/servicePlansApi";
import type {
  BrokerServicePlan,
  PlatformConfigResponse,
} from "@/features/servicePlans/lib/servicePlans.types";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import Notification from "@/components/ui/Notification";
import BrokerUserDetail from "./components/BrokerUserDetail";
import TransactionDetailModal from "./components/TransactionDetailModal";

// Mock analytics data
const mockAnalyticsData = {
  totalUsers: 15420,
  activeUsers: 12350,
  inactiveUsers: 3070,
  avgRegistrationPerMonth: 1285,
  totalDeposits: 4250000,
  totalWithdrawals: 1850000,
  trades24h: 4521,
  volume24h: 2150000,
  allTimeTrades: 125420,
  allTimeVolume: 89500000,
};

// Mock volume chart data for analytics
const mockVolumeData: ChartDataPoint[] = [
  { date: "2025-01-20", value: 1200000 },
  { date: "2025-01-21", value: 1450000 },
  { date: "2025-01-22", value: 980000 },
  { date: "2025-01-23", value: 2100000 },
  { date: "2025-01-24", value: 1850000 },
  { date: "2025-01-25", value: 1620000 },
  { date: "2025-01-26", value: 2400000 },
  { date: "2025-01-27", value: 2150000 },
  { date: "2025-01-28", value: 2800000 },
  { date: "2025-01-29", value: 3100000 },
];

const mockTradesData: ChartDataPoint[] = [
  { date: "2025-01-20", value: 3200 },
  { date: "2025-01-21", value: 3850 },
  { date: "2025-01-22", value: 2980 },
  { date: "2025-01-23", value: 4500 },
  { date: "2025-01-24", value: 4120 },
  { date: "2025-01-25", value: 3800 },
  { date: "2025-01-26", value: 5200 },
  { date: "2025-01-27", value: 4800 },
  { date: "2025-01-28", value: 5100 },
  { date: "2025-01-29", value: 4521 },
];

// Helper function to determine if a service is expired or running based on expiration date
const getServiceExpirationStatus = (
  servicePlan: BrokerServicePlan,
): "running" | "expired" | null => {
  if (!servicePlan.expires_at) return null;

  const expirationDate = new Date(servicePlan.expires_at);
  const currentDate = new Date();

  // If current date has exceeded the expiration date, tag as expired
  if (currentDate > expirationDate) {
    return "expired";
  }

  // If service has started and hasn't expired yet, tag as running
  if (
    servicePlan.started_at &&
    currentDate >= new Date(servicePlan.started_at)
  ) {
    return "running";
  }

  return null;
};

export default function BrokerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [broker, setBroker] = useState<
    (Participant | BrokerInstitution) | null
  >(null);
  const [users, setUsers] = useState<BrokerUser[]>([]);
  const [services, setServices] = useState<BrokerServicePlan[]>([]);
  const [signupData, setSignupData] = useState<ChartDataPoint[]>([]);
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdraw[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [accountingSubTab, setAccountingSubTab] = useState("deposits");

  // User detail view
  const [selectedUser, setSelectedUser] = useState<BrokerUser | null>(null);

  // Transaction detail modal
  const [selectedTransaction, setSelectedTransaction] = useState<
    Deposit | Withdraw | null
  >(null);
  const [transactionType, setTransactionType] = useState<
    "deposit" | "withdrawal"
  >("deposit");
  const [platformConfig, setPlatformConfig] = useState<
    PlatformConfigResponse["data"] | null
  >(null);

  // Notifications
  const [notifications, setNotifications] = useState<
    { message: string; type: "success" | "error"; id: number }[]
  >([]);

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        let brokerData: (Participant | BrokerInstitution) | null = null;

        // Try to fetch from API first
        const apiBroker = await GET_BROKER_INSTITUTION(id);
        if (apiBroker) {
          brokerData = apiBroker;
          console.log("Loaded broker from API:", brokerData);
          const brokerInstitution = brokerData as BrokerInstitution;
          console.log("📋 Broker member_id:", brokerInstitution?.member_id);
        } else {
          // Fall back to mock data
          const mockBroker = await mockApi.getParticipantById(id);
          if (mockBroker) {
            brokerData = mockBroker;
            console.log("Loaded broker from mock data:", brokerData);
          }
        }

        const [usersData, chartData, depositsData, withdrawalsData] =
          await Promise.all([
            LIST_BROKER_USERS(id, brokerData?.name || "Broker").then(
              (apiUsers) => {
                if (apiUsers) {
                  console.log("🟢 Loaded users from API");
                  return apiUsers as typeof apiUsers;
                }
                // Fallback to mock data if API fails
                console.log("🟡 Falling back to mock users");
                return mockApi.getBrokerUsers(id);
              },
            ),
            mockApi.getSignupChartData(id),
            LIST_DEPOSITS({
              institution: "broker",
              trustee_id: id,
            }),
            LIST_WITHDRAWS({
              institution: "broker",
              trustee_id: id,
            }),
          ]);

        setBroker(brokerData);
        setUsers(usersData);
        setSignupData(chartData);
        setDeposits(depositsData || []);
        setWithdrawals(withdrawalsData || []);
        // Fetch institution services using institution ID
        console.log(
          "📋 BrokerDetail - About to fetch services with institution id:",
          id,
        );
        console.log("📋 BrokerDetail - institution id type:", typeof id);

        const servicePlansData = id ? await GET_INSTITUTION_SERVICES(id) : [];

        setServices(servicePlansData || []);
        console.log(
          "📋 BrokerDetail - Institution services loaded:",
          servicePlansData,
        );

        // Fetch platform configuration using institution id
        console.log(
          "📋 BrokerDetail - About to fetch platform config with id:",
          id,
        );
        const platformConfigData = await GET_PLATFORM_CONFIG(id);
        setPlatformConfig(platformConfigData);
        console.log(
          "📋 BrokerDetail - Platform config loaded:",
          platformConfigData,
        );
      } catch (error) {
        console.error("Failed to fetch broker data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!broker) {
    return (
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        <div className="text-center py-12">
          <Building2 className="mx-auto text-muted-foreground mb-4" size={48} />
          <p className="text-muted-foreground">Broker not found</p>
          <Link
            to="/participants/brokers"
            className="text-primary hover:underline mt-2 inline-block"
          >
            Back to Brokers
          </Link>
        </div>
      </div>
    );
  }

  // If a user is selected, show user detail view
  if (selectedUser) {
    return (
      <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
        <BrokerUserDetail
          user={selectedUser}
          onBack={() => setSelectedUser(null)}
        />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Notifications */}
      {notifications.map((n) => (
        <Notification
          key={n.id}
          message={n.message}
          type={n.type}
          onClose={() => removeNotification(n.id)}
        />
      ))}

      {/* Header */}
      <div className="space-y-4">
        <Link
          to="/participants/brokers"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Brokers
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-4 rounded-xl bg-primary/10">
              <Building2 size={32} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">
                {broker?.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <StatusBadge
                  variant={getStatusVariant(broker?.status || "pending")}
                  dot
                >
                  {broker?.status || "pending"}
                </StatusBadge>
                <StatusBadge
                  variant={getStatusVariant(
                    "country" in (broker || {})
                      ? (broker as BrokerInstitution).kyc
                          ?.verification_status || "pending"
                      : (broker as Participant).licenseStatus || "pending",
                  )}
                >
                  {"country" in (broker || {})
                    ? (broker as BrokerInstitution).kyc?.verification_status ||
                      "pending"
                    : getLicenseStatusLabel(
                        (broker as Participant).licenseStatus || "pending",
                      )}
                </StatusBadge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin size={14} />
                  {"country" in (broker || {})
                    ? (broker as BrokerInstitution).country
                    : (broker as Participant).jurisdiction}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {(broker as Participant).KaucusNumber}
            </span>
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {(broker as Participant).accountNumber}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Users size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {mockAnalyticsData.totalUsers.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <UserPlus size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {"totalSignups" in (broker || {})
                    ? (broker as Participant).totalSignups?.toLocaleString() ||
                      0
                    : users.length.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Signups (30d)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <LogIn size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {"totalSignins" in (broker || {})
                    ? (broker as Participant).totalSignins?.toLocaleString() ||
                      0
                    : deposits.length.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Sign-ins (30d)</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <TrendingUp size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${(mockAnalyticsData.volume24h / 1000000).toFixed(2)}M
                </p>
                <p className="text-sm text-muted-foreground">Volume (24h)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="overview"
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="config">Configuration</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="accounting">Accounting</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-muted-foreground" />
                  <span className="text-sm">
                    {"contactEmail" in (broker || {})
                      ? (broker as Participant).contactEmail
                      : (broker as BrokerInstitution).contact_information
                          .contact_email || "N/A"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-muted-foreground" />
                  <span className="text-sm">
                    {"contactPhone" in (broker || {})
                      ? (broker as Participant).contactPhone
                      : (broker as BrokerInstitution).contact_information
                          .contact_phone || "N/A"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-muted-foreground" />
                  <span className="text-sm">
                    {(broker as BrokerInstitution).contact_information
                      .address || "N/A"}
                  </span>
                </div>
                {(("website" in (broker || {}) &&
                  (broker as Participant).website) ||
                  ("website" in (broker || {}) &&
                    (broker as BrokerInstitution).contact_information
                      .website)) && (
                  <div className="flex items-center gap-3">
                    <Globe size={18} className="text-muted-foreground" />
                    <a
                      href={
                        (broker as BrokerInstitution).contact_information
                          .website
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      {
                        (broker as BrokerInstitution).contact_information
                          .website
                      }
                      <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Platform Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Platform Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Subdomain
                  </span>
                  <a
                    href={
                      (broker as BrokerInstitution).platform_details.subdomain
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                  >
                    {(broker as BrokerInstitution).platform_details.subdomain}
                    <ExternalLink size={12} />
                  </a>
                </div>
                {"registrationDate" in (broker || {}) && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Registration Date
                    </span>
                    <span className="text-sm font-medium">
                      {new Date(
                        (broker as Participant).registrationDate,
                      ).toLocaleDateString()}
                    </span>
                  </div>
                )}
                {"lastActivity" in (broker || {}) && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Last Activity
                    </span>
                    <span className="text-sm font-medium">
                      {new Date(
                        (broker as Participant).lastActivity,
                      ).toLocaleDateString()}
                    </span>
                  </div>
                )}
                {"documentsVerified" in (broker || {}) && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Documents
                    </span>
                    <span className="text-sm font-medium">
                      {(broker as Participant).documentsVerified}/
                      {(broker as Participant).documentsSubmitted} verified
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-success/5 rounded-lg border border-success/20">
                    <p className="text-sm text-muted-foreground">
                      Active Users
                    </p>
                    <p className="text-xl font-bold text-foreground mt-1">
                      {mockAnalyticsData.activeUsers.toLocaleString()}
                    </p>
                    <p className="text-xs text-success mt-1">
                      {(
                        (mockAnalyticsData.activeUsers /
                          mockAnalyticsData.totalUsers) *
                        100
                      ).toFixed(1)}
                      % of total
                    </p>
                  </div>
                  <div className="p-4 bg-warning/5 rounded-lg border border-warning/20">
                    <p className="text-sm text-muted-foreground">
                      Inactive Users
                    </p>
                    <p className="text-xl font-bold text-foreground mt-1">
                      {mockAnalyticsData.inactiveUsers.toLocaleString()}
                    </p>
                    <p className="text-xs text-warning mt-1">
                      {(
                        (mockAnalyticsData.inactiveUsers /
                          mockAnalyticsData.totalUsers) *
                        100
                      ).toFixed(1)}
                      % of total
                    </p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <p className="text-sm text-muted-foreground">
                      Total Deposits
                    </p>
                    <p className="text-xl font-bold text-foreground mt-1">
                      ${(mockAnalyticsData.totalDeposits / 1000000).toFixed(2)}M
                    </p>
                  </div>
                  <div className="p-4 bg-accent rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground">
                      Total Withdrawals
                    </p>
                    <p className="text-xl font-bold text-foreground mt-1">
                      $
                      {(mockAnalyticsData.totalWithdrawals / 1000000).toFixed(
                        2,
                      )}
                      M
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Signup Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 size={20} />
                  User Signups (Last 10 Days)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={signupData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        className="stroke-muted"
                      />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) =>
                          new Date(value).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })
                        }
                        className="text-muted-foreground text-xs"
                      />
                      <YAxis className="text-muted-foreground text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary) / 0.2)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Broker Users ({users.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {users.length === 0 ? (
                <div className="text-center py-12">
                  <Users
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">
                    No users registered yet
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          User
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Kaucus Number
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Account
                        </th>
                        {/* <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Balance
                        </th> */}
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          KYC Level
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Status
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr
                          key={user.id}
                          className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                          onClick={() => setSelectedUser(user)}
                        >
                          <td className="py-4 px-4">
                            <div>
                              <p className="font-medium text-foreground">
                                {user.username || user.email}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {user.email}
                              </p>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm font-mono">
                            {user.KaucusNumber}
                          </td>
                          <td className="py-4 px-4 text-sm font-mono">
                            {user.accountNumber}
                          </td>
                          {/* <td className="py-4 px-4">
                            <div>
                              <p className="font-medium text-foreground">
                                ${user.balance.available.toLocaleString()}
                              </p>
                              {user.balance.pending > 0 && (
                                <p className="text-xs text-warning">
                                  +${user.balance.pending.toLocaleString()}{" "}
                                  pending
                                </p>
                              )}
                            </div>
                          </td> */}
                          <td className="py-4 px-4">
                            <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                              Level {user.kycLevel}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <StatusBadge
                              variant={getStatusVariant(user.status)}
                              dot
                            >
                              {user.status}
                            </StatusBadge>
                          </td>
                          <td className="py-4 px-4">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedUser(user);
                              }}
                              className="p-2 hover:bg-muted rounded-lg transition-colors"
                            >
                              <Eye
                                size={16}
                                className="text-muted-foreground"
                              />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Services Tab */}
        <TabsContent value="services">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Service Plans ({services.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {services.length === 0 ? (
                <div className="text-center py-12">
                  <Server
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">
                    No service plans found
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map((servicePlan) => {
                    const expirationStatus =
                      getServiceExpirationStatus(servicePlan);

                    return (
                      <div
                        key={servicePlan.id}
                        className="p-4 border border-border rounded-xl hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Server size={20} className="text-primary" />
                          </div>
                          <div className="flex items-center gap-2">
                            <StatusBadge
                              variant={getStatusVariant(servicePlan.status)}
                              dot
                            >
                              {servicePlan.status}
                            </StatusBadge>
                            {expirationStatus && (
                              <StatusBadge
                                variant={
                                  expirationStatus === "expired"
                                    ? "destructive"
                                    : "success"
                                }
                                dot
                              >
                                {expirationStatus}
                              </StatusBadge>
                            )}
                          </div>
                        </div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {servicePlan.service.name}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {servicePlan.service.description}
                        </p>
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <div className="flex justify-between">
                            <span>Service Code:</span>
                            <span className="font-medium text-foreground capitalize">
                              {servicePlan.service.code.replace("_", " ")}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Plan:</span>
                            <span className="font-medium text-foreground">
                              {servicePlan.plan.plan_name}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Fee:</span>
                            <span className="font-medium text-foreground">
                              {servicePlan.plan.fee_amount}{" "}
                              {servicePlan.plan.currency}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Billing:</span>
                            <span className="font-medium text-foreground capitalize">
                              {servicePlan.plan.billing_cycle.replace("_", " ")}
                            </span>
                          </div>
                          {servicePlan.started_at && (
                            <div className="flex justify-between">
                              <span>Started:</span>
                              <span className="font-medium text-foreground">
                                {new Date(
                                  servicePlan.started_at,
                                ).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                          {servicePlan.expires_at && (
                            <div className="flex justify-between">
                              <span>Expires:</span>
                              <span className="font-medium text-foreground">
                                {new Date(
                                  servicePlan.expires_at,
                                ).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Config Tab */}
        <TabsContent value="config">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Globe size={20} />
                  Platform Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Configuration Date
                  </span>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-muted-foreground" />
                    <span className="font-medium">
                      {platformConfig?.platform_configuration
                        ? new Date(
                            platformConfig.platform_configuration
                              .configuration_date,
                          ).toLocaleDateString()
                        : "N/A"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Amount Paid
                  </span>
                  <span className="font-medium text-success">
                    {platformConfig?.platform_configuration?.amount_paid
                      ? `$${Number(platformConfig.platform_configuration.amount_paid).toLocaleString()}`
                      : "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Subdomain
                  </span>
                  <span className="font-mono text-sm">
                    {platformConfig?.platform_configuration?.subdomain || "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">
                    Full URL
                  </span>
                  <a
                    href={
                      platformConfig?.platform_configuration?.full_url || "#"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                  >
                    {platformConfig?.platform_configuration?.full_url || "N/A"}
                    <ExternalLink size={12} />
                  </a>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">
                    Broker Name
                  </span>
                  <span className="font-medium">
                    {platformConfig?.platform_configuration?.broker_name ||
                      "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <StatusBadge
                    variant={getStatusVariant(
                      platformConfig?.platform_configuration?.status ||
                        "inactive",
                    )}
                    dot
                  >
                    {platformConfig?.platform_configuration?.status || "N/A"}
                  </StatusBadge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <DollarSign size={20} />
                  Fee Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Trading Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {platformConfig?.fee_configuration?.trading_fee || "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Maker Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {platformConfig?.fee_configuration?.maker_fee || "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Taker Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {platformConfig?.fee_configuration?.taker_fee || "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Withdrawal Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {platformConfig?.fee_configuration?.withdrawal_fee || "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">
                    Deposit Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {platformConfig?.fee_configuration?.deposit_fee || "N/A"}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Platform Preview */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings size={20} />
                  Platform Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border border-border rounded-xl overflow-hidden bg-muted/50">
                  <div className="p-3 bg-muted border-b border-border flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-destructive/50" />
                      <div className="w-3 h-3 rounded-full bg-warning/50" />
                      <div className="w-3 h-3 rounded-full bg-success/50" />
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="px-4 py-1 bg-background rounded text-xs font-mono text-muted-foreground">
                        {platformConfig?.platform_configuration?.full_url ||
                          "N/A"}
                      </div>
                    </div>
                  </div>
                  <div className="aspect-video bg-card flex items-center justify-center">
                    {platformConfig?.platform_configuration?.full_url ? (
                      <iframe
                        src={platformConfig.platform_configuration.full_url}
                        className="w-full h-full"
                        title="Platform Preview"
                        sandbox="allow-scripts allow-same-origin"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <p className="text-muted-foreground">
                        No platform URL available
                      </p>
                    )}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-3">
                  Live preview of the broker's deployed trading platform
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {mockAnalyticsData.totalUsers.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">
                    Avg Registrations/Month
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {mockAnalyticsData.avgRegistrationPerMonth.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Active Users</p>
                  <p className="text-2xl font-bold text-success mt-1">
                    {mockAnalyticsData.activeUsers.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">
                    Inactive Users
                  </p>
                  <p className="text-2xl font-bold text-warning mt-1">
                    {mockAnalyticsData.inactiveUsers.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Transaction Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-success/5 border-success/20">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">
                    Total Deposits
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    ${(mockAnalyticsData.totalDeposits / 1000000).toFixed(2)}M
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-warning/5 border-warning/20">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">
                    Total Withdrawals
                  </p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    ${(mockAnalyticsData.totalWithdrawals / 1000000).toFixed(2)}
                    M
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Trades (24h)</p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {mockAnalyticsData.trades24h.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-accent border-border">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Volume (24h)</p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    ${(mockAnalyticsData.volume24h / 1000000).toFixed(2)}M
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* All Time Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        All Time Trades
                      </p>
                      <p className="text-3xl font-bold text-foreground mt-1">
                        {mockAnalyticsData.allTimeTrades.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-primary/10">
                      <Activity size={32} className="text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        All Time Volume
                      </p>
                      <p className="text-3xl font-bold text-foreground mt-1">
                        $
                        {(mockAnalyticsData.allTimeVolume / 1000000).toFixed(2)}
                        M
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-success/10">
                      <TrendingUp size={32} className="text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Trading Volume (10 Days)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockVolumeData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          className="stroke-muted"
                        />
                        <XAxis
                          dataKey="date"
                          tickFormatter={(value) =>
                            new Date(value).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })
                          }
                          className="text-muted-foreground text-xs"
                        />
                        <YAxis
                          tickFormatter={(value) =>
                            `$${(value / 1000000).toFixed(1)}M`
                          }
                          className="text-muted-foreground text-xs"
                        />
                        <Tooltip
                          formatter={(value: number) => [
                            `$${value.toLocaleString()}`,
                            "Volume",
                          ]}
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke="hsl(var(--success))"
                          fill="hsl(var(--success) / 0.2)"
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Trade Count (10 Days)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={mockTradesData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          className="stroke-muted"
                        />
                        <XAxis
                          dataKey="date"
                          tickFormatter={(value) =>
                            new Date(value).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })
                          }
                          className="text-muted-foreground text-xs"
                        />
                        <YAxis className="text-muted-foreground text-xs" />
                        <Tooltip
                          formatter={(value: number) => [
                            value.toLocaleString(),
                            "Trades",
                          ]}
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke="hsl(var(--primary))"
                          fill="hsl(var(--primary) / 0.2)"
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Accounting Tab */}
        <TabsContent value="accounting">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <DollarSign size={20} />
                Accounting Records
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs
                defaultValue="deposits"
                value={accountingSubTab}
                onValueChange={setAccountingSubTab}
              >
                <TabsList>
                  <TabsTrigger value="deposits">
                    Deposits ({deposits.length})
                  </TabsTrigger>
                  <TabsTrigger value="withdrawals">
                    Withdrawals ({withdrawals.length})
                  </TabsTrigger>
                </TabsList>

                {/* Deposits SubTab */}
                <TabsContent value="deposits" className="mt-4">
                  {deposits.length === 0 ? (
                    <div className="text-center py-12">
                      <DollarSign
                        className="mx-auto text-muted-foreground mb-4"
                        size={48}
                      />
                      <p className="text-muted-foreground">No deposits found</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              ID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Member ID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Currency
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Amount
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Fee
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Status
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Address
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Created At
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {deposits.map((deposit) => (
                            <tr
                              key={deposit.id}
                              className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                              onClick={() => {
                                setSelectedTransaction(deposit);
                                setTransactionType("deposit");
                              }}
                            >
                              <td className="py-4 px-4 text-sm font-mono">
                                {deposit.id}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {deposit.member_id}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {deposit.currency_id}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {deposit.amount}
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {deposit.fee}
                              </td>
                              <td className="py-4 px-4 text-sm">
                                <StatusBadge
                                  variant={getStatusVariant(deposit.aasm_state)}
                                  dot
                                >
                                  {deposit.aasm_state}
                                </StatusBadge>
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground truncate max-w-xs">
                                {deposit.address}
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {new Date(
                                  deposit.created_at,
                                ).toLocaleDateString()}
                              </td>
                              <td className="py-4 px-4">
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                  <Eye
                                    size={16}
                                    className="text-muted-foreground"
                                  />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </TabsContent>

                {/* Withdrawals SubTab */}
                <TabsContent value="withdrawals" className="mt-4">
                  {withdrawals.length === 0 ? (
                    <div className="text-center py-12">
                      <DollarSign
                        className="mx-auto text-muted-foreground mb-4"
                        size={48}
                      />
                      <p className="text-muted-foreground">
                        No withdrawals found
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              ID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Member ID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Currency
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Amount
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Fee
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Sum
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Status
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              RID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Created At
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {withdrawals.map((withdrawal) => (
                            <tr
                              key={withdrawal.id}
                              className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                              onClick={() => {
                                setSelectedTransaction(withdrawal);
                                setTransactionType("withdrawal");
                              }}
                            >
                              <td className="py-4 px-4 text-sm font-mono">
                                {withdrawal.id}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {withdrawal.member_id}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {withdrawal.currency_id}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {withdrawal.amount}
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {withdrawal.fee}
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {withdrawal.sum}
                              </td>
                              <td className="py-4 px-4 text-sm">
                                <StatusBadge
                                  variant={getStatusVariant(
                                    withdrawal.aasm_state,
                                  )}
                                  dot
                                >
                                  {withdrawal.aasm_state}
                                </StatusBadge>
                              </td>
                              <td className="py-4 px-4 text-sm font-mono">
                                {withdrawal.rid}
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {new Date(
                                  withdrawal.created_at,
                                ).toLocaleDateString()}
                              </td>
                              <td className="py-4 px-4">
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                  <Eye
                                    size={16}
                                    className="text-muted-foreground"
                                  />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Transaction Detail Modal */}
      <TransactionDetailModal
        transaction={selectedTransaction}
        type={transactionType}
        onClose={() => setSelectedTransaction(null)}
      />
    </div>
  );
}
