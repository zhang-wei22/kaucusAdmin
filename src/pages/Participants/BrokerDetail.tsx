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
  CheckCircle,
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
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import {
  mockApi,
  type Participant,
  type BrokerUser,
  type BrokerService,
  type ChartDataPoint,
} from "@/lib/mock-data";
import { GET_ALL_COMPANY_SERVICES } from "@/features/companyServices/lib/companyServicesApi";
import { ENABLE_COMPANY_SERVICE } from "@/Dashboard/UserManagement/models/companyServiceApi";
import { LIST_DEPOSITS } from "@/features/deposit/lib/depositApi";
import { LIST_WITHDRAWS } from "@/features/withdraws/lib/withdrawsApi";
import type { Deposit } from "@/features/deposit/lib/deposit.types";
import type { Withdraw } from "@/features/withdraws/lib/withdraws.types";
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

// Extended service type for broker services
interface ExtendedBrokerService extends BrokerService {
  serviceType?: "stock" | "futures" | "private_market" | "options" | "spot";
}

// Mock enhanced services
const mockEnhancedServices: ExtendedBrokerService[] = [
  {
    id: "BS001",
    serviceName: "Spot Trading",
    serviceDescription:
      "Full spot trading platform with order book and matching engine",
    planName: "Enterprise",
    status: "active",
    startedAt: "2024-01-15",
    expiresAt: "2025-01-15",
    serviceType: "spot",
  },
  {
    id: "BS002",
    serviceName: "Futures Trading",
    serviceDescription:
      "Derivatives trading with margin and leveraged positions",
    planName: "Pro",
    status: "pending",
    startedAt: "2024-03-01",
    expiresAt: "2025-03-01",
    serviceType: "futures",
  },
  {
    id: "BS003",
    serviceName: "Private Market",
    serviceDescription: "Access to private placement and pre-IPO offerings",
    planName: "Premium",
    status: "pending",
    startedAt: "2024-06-01",
    expiresAt: "2024-12-01",
    serviceType: "private_market",
  },
  {
    id: "BS004",
    serviceName: "Options Trading",
    serviceDescription: "Options contracts for hedging and speculation",
    planName: "Enterprise",
    status: "inactive",
    startedAt: "2024-07-01",
    expiresAt: "2025-07-01",
    serviceType: "options",
  },
  {
    id: "BS005",
    serviceName: "Stock Trading",
    serviceDescription: "Traditional equity trading on listed stocks",
    planName: "Standard",
    status: "suspended",
    startedAt: "2024-02-01",
    expiresAt: "2024-08-01",
    serviceType: "stock",
  },
];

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

// Mock platform config
const mockPlatformConfig = {
  configuredDate: "2024-01-15",
  amountPaid: 25000,
  subdomain: "meridian",
  fullUrl: "https://egoras.kaucus.org",
  fees: {
    tradingFee: 0.1,
    withdrawalFee: 0.5,
    depositFee: 0,
    makerFee: 0.08,
    takerFee: 0.12,
  },
};

export default function BrokerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [broker, setBroker] = useState<Participant | null>(null);
  const [users, setUsers] = useState<BrokerUser[]>([]);
  const [services, setServices] = useState<ExtendedBrokerService[]>([]);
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

  // Service modals
  const [showEnableServiceModal, setShowEnableServiceModal] = useState(false);
  const [showApproveAllModal, setShowApproveAllModal] = useState(false);
  const [selectedService, setSelectedService] =
    useState<ExtendedBrokerService | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState<
    { message: string; type: "success" | "error"; id: number }[]
  >([]);

  const addNotification = (message: string, type: "success" | "error") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { message, type, id }]);
  };

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const [
          brokerData,
          usersData,
          servicesData,
          chartData,
          depositsData,
          withdrawalsData,
        ] = await Promise.all([
          mockApi.getParticipantById(id),
          mockApi.getBrokerUsers(id),
          mockApi.getBrokerServices(id),
          mockApi.getSignupChartData(id),
          LIST_DEPOSITS(),
          LIST_WITHDRAWS(),
        ]);

        setBroker(brokerData || null);
        setUsers(usersData);
        // Use enhanced mock services
        setServices(mockEnhancedServices);
        setSignupData(chartData);
        setDeposits(depositsData || []);
        setWithdrawals(withdrawalsData || []);

        // Also try to fetch real company services
        try {
          const realServices = await GET_ALL_COMPANY_SERVICES();
          if (realServices && realServices.length > 0) {
            console.log("Real services available:", realServices);
          }
        } catch {
          console.log("Using mock services");
        }
      } catch {
        console.error("Failed to fetch broker data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleEnableService = async () => {
    if (!selectedService || !broker) return;

    setIsProcessing(true);
    try {
      await ENABLE_COMPANY_SERVICE({
        company_id: broker.id,
        service_id: selectedService.id,
      });
      addNotification(
        `Successfully enabled ${selectedService.serviceName}`,
        "success",
      );
      setShowEnableServiceModal(false);
      setSelectedService(null);
    } catch {
      addNotification("Failed to enable service", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleApproveAllServices = async () => {
    setIsProcessing(true);
    try {
      // Mock approve all pending services
      const pendingServices = services.filter((s) => s.status === "pending");
      for (const service of pendingServices) {
        if (broker) {
          await ENABLE_COMPANY_SERVICE({
            company_id: broker.id,
            service_id: service.id,
          });
        }
      }
      addNotification(
        `Successfully approved ${pendingServices.length} pending services`,
        "success",
      );
      // Update local state
      setServices((prev) =>
        prev.map((s) =>
          s.status === "pending" ? { ...s, status: "active" as const } : s,
        ),
      );
      setShowApproveAllModal(false);
    } catch {
      addNotification("Failed to approve services", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const pendingServicesCount = services.filter(
    (s) => s.status === "pending",
  ).length;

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
                {broker.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <StatusBadge variant={getStatusVariant(broker.status)} dot>
                  {broker.status}
                </StatusBadge>
                <StatusBadge variant={getStatusVariant(broker.licenseStatus)}>
                  {getLicenseStatusLabel(broker.licenseStatus)}
                </StatusBadge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin size={14} />
                  {broker.jurisdiction}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {broker.KaucusNumber}
            </span>
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {broker.accountNumber}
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
                  {broker.totalSignups?.toLocaleString() || 0}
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
                  {broker.totalSignins?.toLocaleString() || 0}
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
                  <span className="text-sm">{broker.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-muted-foreground" />
                  <span className="text-sm">{broker.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-muted-foreground" />
                  <span className="text-sm">{broker.address}</span>
                </div>
                {broker.website && (
                  <div className="flex items-center gap-3">
                    <Globe size={18} className="text-muted-foreground" />
                    <a
                      href={broker.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      {broker.website}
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
                    href={mockPlatformConfig.fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                  >
                    {mockPlatformConfig.fullUrl}
                    <ExternalLink size={12} />
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Registration Date
                  </span>
                  <span className="text-sm font-medium">
                    {new Date(broker.registrationDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Last Activity
                  </span>
                  <span className="text-sm font-medium">
                    {new Date(broker.lastActivity).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Documents
                  </span>
                  <span className="text-sm font-medium">
                    {broker.documentsVerified}/{broker.documentsSubmitted}{" "}
                    verified
                  </span>
                </div>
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
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Balance
                        </th>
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
                          <td className="py-4 px-4">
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
                          </td>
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
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  Deployed Services ({services.length})
                </CardTitle>
                {pendingServicesCount > 0 && (
                  <button
                    onClick={() => setShowApproveAllModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-success text-success-foreground rounded-lg text-sm font-medium hover:bg-success/90 transition-colors"
                  >
                    <CheckCircle size={16} />
                    Approve All Pending ({pendingServicesCount})
                  </button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {services.length === 0 ? (
                <div className="text-center py-12">
                  <Server
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">No services deployed</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="p-4 border border-border rounded-xl hover:border-primary/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Server size={20} className="text-primary" />
                        </div>
                        <StatusBadge
                          variant={getStatusVariant(service.status)}
                          dot
                        >
                          {service.status}
                        </StatusBadge>
                      </div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {service.serviceName}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {service.serviceDescription}
                      </p>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Type:</span>
                          <span className="font-medium text-foreground capitalize">
                            {service.serviceType?.replace("_", " ") || "N/A"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Plan:</span>
                          <span className="font-medium text-foreground">
                            {service.planName}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Expires:</span>
                          <span className="font-medium text-foreground">
                            {new Date(service.expiresAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      {(service.status === "suspended" ||
                        service.status === "inactive") && (
                        <button
                          onClick={() => {
                            setSelectedService(service);
                            setShowEnableServiceModal(true);
                          }}
                          className="w-full mt-3 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                        >
                          Enable Service
                        </button>
                      )}
                    </div>
                  ))}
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
                      {new Date(
                        mockPlatformConfig.configuredDate,
                      ).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Amount Paid
                  </span>
                  <span className="font-medium text-success">
                    ${mockPlatformConfig.amountPaid.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Subdomain
                  </span>
                  <span className="font-mono text-sm">
                    {mockPlatformConfig.subdomain}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">
                    Full URL
                  </span>
                  <a
                    href={mockPlatformConfig.fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                  >
                    {mockPlatformConfig.fullUrl}
                    <ExternalLink size={12} />
                  </a>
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
                    {mockPlatformConfig.fees.tradingFee}%
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Maker Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {mockPlatformConfig.fees.makerFee}%
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Taker Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {mockPlatformConfig.fees.takerFee}%
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Withdrawal Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {mockPlatformConfig.fees.withdrawalFee}%
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">
                    Deposit Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {mockPlatformConfig.fees.depositFee}%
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
                        {mockPlatformConfig.fullUrl}
                      </div>
                    </div>
                  </div>
                  <div className="aspect-video bg-card flex items-center justify-center">
                    <iframe
                      src={mockPlatformConfig.fullUrl}
                      className="w-full h-full"
                      title="Platform Preview"
                      sandbox="allow-scripts allow-same-origin"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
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
                              TID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Currency
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Amount
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              State
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Email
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
                                {deposit.tid}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {deposit.currency}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {deposit.amount}
                              </td>
                              <td className="py-4 px-4 text-sm">
                                <StatusBadge
                                  variant={getStatusVariant(deposit.state)}
                                  dot
                                >
                                  {deposit.state}
                                </StatusBadge>
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {deposit.email}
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
                              TID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Currency
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Amount
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              State
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Email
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
                                {withdrawal.tid}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {withdrawal.currency}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {withdrawal.amount}
                              </td>
                              <td className="py-4 px-4 text-sm">
                                <StatusBadge
                                  variant={getStatusVariant(withdrawal.state)}
                                  dot
                                >
                                  {withdrawal.state}
                                </StatusBadge>
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {withdrawal.email}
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

      {/* Enable Service Modal */}
      <ConfirmationModal
        isOpen={showEnableServiceModal}
        onClose={() => setShowEnableServiceModal(false)}
        onConfirm={handleEnableService}
        title="Enable Service"
        message={`Are you sure you want to enable "${selectedService?.serviceName}" for ${broker.name}?`}
        type="approve"
        confirmText="Enable Service"
        isLoading={isProcessing}
      />

      {/* Approve All Services Modal */}
      <ConfirmationModal
        isOpen={showApproveAllModal}
        onClose={() => setShowApproveAllModal(false)}
        onConfirm={handleApproveAllServices}
        title="Approve All Pending Services"
        message={`Are you sure you want to approve all ${pendingServicesCount} pending services for ${broker.name}? This action will enable: ${services
          .filter((s) => s.status === "pending")
          .map((s) => s.serviceName)
          .join(", ")}`}
        type="approve"
        confirmText="Approve All"
        isLoading={isProcessing}
      />

      {/* Transaction Detail Modal */}
      <TransactionDetailModal
        transaction={selectedTransaction}
        type={transactionType}
        onClose={() => setSelectedTransaction(null)}
      />
    </div>
  );
}
