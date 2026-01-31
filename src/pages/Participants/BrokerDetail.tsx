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
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import Notification from "@/components/ui/Notification";

export default function BrokerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [broker, setBroker] = useState<Participant | null>(null);
  const [users, setUsers] = useState<BrokerUser[]>([]);
  const [services, setServices] = useState<BrokerService[]>([]);
  const [signupData, setSignupData] = useState<ChartDataPoint[]>([]);
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdraw[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [accountingSubTab, setAccountingSubTab] = useState("deposits");

  // Service modals
  const [showEnableServiceModal, setShowEnableServiceModal] = useState(false);
  const [selectedService, setSelectedService] = useState<BrokerService | null>(
    null,
  );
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
        setServices(servicesData);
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
                  {broker.totalUsers?.toLocaleString() || 0}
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
                  {broker.monthlyVolume || "$0"}
                </p>
                <p className="text-sm text-muted-foreground">Monthly Volume</p>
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
        <TabsList className="w-full justify-start">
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
                  <span className="text-sm font-medium">
                    {broker.subdomain || "Not configured"}
                  </span>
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

            {/* Signup Chart */}
            <Card className="lg:col-span-2">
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
                          NA Number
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
                          Last Login
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr
                          key={user.id}
                          className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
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
                          <td className="py-4 px-4 text-sm text-muted-foreground">
                            {new Date(user.lastLogin).toLocaleDateString()}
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
                Deployed Services ({services.length})
              </CardTitle>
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
                      {service.status === "suspended" && (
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
                  Subdomain Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground">
                    Current Subdomain
                  </label>
                  <p className="font-medium text-foreground mt-1">
                    {broker.subdomain || "Not configured"}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">
                    Primary Domain
                  </label>
                  <p className="font-medium text-foreground mt-1">Kaucus.com</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <DollarSign size={20} />
                  Fee Structure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Trading Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {broker.fees?.tradingFee || 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Withdrawal Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {broker.fees?.withdrawalFee || 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Deposit Fee
                  </span>
                  <span className="font-medium text-foreground">
                    {broker.fees?.depositFee || 0}%
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <div className="grid grid-cols-1 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity size={20} />
                  Activity Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={signupData}>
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
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--primary))" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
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
                              Type
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Amount
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Fee
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              State
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Email
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              UID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Created At
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {deposits.map((deposit) => (
                            <tr
                              key={deposit.id}
                              className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                            >
                              <td className="py-4 px-4 text-sm font-mono">
                                {deposit.tid}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {deposit.currency}
                              </td>
                              <td className="py-4 px-4 text-sm">
                                <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                                  {deposit.type}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {deposit.amount}
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {deposit.fee}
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
                              <td className="py-4 px-4 text-sm font-mono">
                                {deposit.uid}
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {new Date(
                                  deposit.created_at,
                                ).toLocaleDateString()}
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
                              Type
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Amount
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                              Fee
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
                          </tr>
                        </thead>
                        <tbody>
                          {withdrawals.map((withdrawal) => (
                            <tr
                              key={withdrawal.id}
                              className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                            >
                              <td className="py-4 px-4 text-sm font-mono">
                                {withdrawal.tid}
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {withdrawal.currency}
                              </td>
                              <td className="py-4 px-4 text-sm">
                                <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                                  {withdrawal.type}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-sm font-medium">
                                {withdrawal.amount}
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">
                                {withdrawal.fee}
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
    </div>
  );
}
