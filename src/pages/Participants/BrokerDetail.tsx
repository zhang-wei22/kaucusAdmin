import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Users,
  UserPlus,
  LogIn,
  TrendingUp,
  MapPin,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  StatusBadge,
  getStatusVariant,
  getLicenseStatusLabel,
} from "@/components/ui/status-badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { mockApi, type Participant, type BrokerUser } from "@/lib/mock-data";
import { LIST_DEPOSITS } from "@/features/deposit/lib/depositApi";
import { LIST_WITHDRAWS } from "@/features/withdraws/lib/withdrawsApi";
import type { Deposit } from "@/features/deposit/lib/deposit.types";
import type { Withdraw } from "@/features/withdraws/lib/withdraws.types";
import {
  GET_BROKER_INSTITUTION,
  LIST_BROKER_USERS,
} from "@/features/brokerDetail";
import type { BrokerInstitution } from "@/features/brokerDetail";
import Notification from "@/components/ui/Notification";
import BrokerUserDetail from "./components/BrokerUserDetail";
import TransactionDetailModal from "./components/TransactionDetailModal";
import ServiceModal from "./components/ServiceModal";
import {
  OverviewTab,
  UsersTab,
  ServicesTab,
  ConfigTab,
  AnalyticsTab,
  AccountingTab,
  mockAnalyticsData,
  mockVolumeData,
  mockTradesData,
} from "./components/BrokerTabs";
import { GET_INSTITUTION_SERVICES } from "@/features/BrokerService/brokerServiceApi";
import { BrokerServicePlan } from "@/features/BrokerService/brokerService.types";
import { PlatformConfigResponse } from "@/features/platformConfig/platformConfig.types";
import { GET_PLATFORM_CONFIG } from "@/features/platformConfig/platformConfigApi";

export default function BrokerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [broker, setBroker] = useState<
    (Participant | BrokerInstitution) | null
  >(null);
  const [users, setUsers] = useState<BrokerUser[]>([]);
  const [signupData, setSignupData] = useState<
    { date: string; value: number }[]
  >([]);
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdraw[]>([]);
  const [services, setServices] = useState<BrokerServicePlan[]>([]);
  const [platformConfig, setPlatformConfig] = useState<
    PlatformConfigResponse["data"] | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [accountingSubTab, setAccountingSubTab] = useState("deposits");

  // User detail view
  const [selectedUser, setSelectedUser] = useState<BrokerUser | null>(null);

  // Service modal
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);

  // Transaction detail modal
  const [selectedTransaction, setSelectedTransaction] = useState<
    Deposit | Withdraw | null
  >(null);
  const [transactionType, setTransactionType] = useState<
    "deposit" | "withdrawal"
  >("deposit");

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

        const [
          usersData,
          chartData,
          depositsData,
          withdrawalsData,
          servicesData,
          configData,
        ] = await Promise.all([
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
          GET_INSTITUTION_SERVICES(id),
          GET_PLATFORM_CONFIG(id),
        ]);

        setBroker(brokerData);
        setUsers(usersData);
        setSignupData(chartData);
        setDeposits(depositsData || []);
        setWithdrawals(withdrawalsData || []);
        setServices(servicesData || []);
        setPlatformConfig(configData || null);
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
          <OverviewTab
            broker={broker}
            signupData={signupData}
            mockAnalyticsData={mockAnalyticsData}
          />
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users">
          <UsersTab
            users={users}
            onSelectUser={(user) => setSelectedUser(user)}
          />
        </TabsContent>

        {/* Services Tab */}
        <TabsContent value="services">
          <ServicesTab
            services={services}
            onAddService={() => setIsServiceModalOpen(true)}
          />
        </TabsContent>

        {/* Config Tab */}
        <TabsContent value="config">
          <ConfigTab platformConfig={platformConfig} />
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <AnalyticsTab
            mockAnalyticsData={mockAnalyticsData}
            mockVolumeData={mockVolumeData}
            mockTradesData={mockTradesData}
          />
        </TabsContent>

        {/* Accounting Tab */}
        <TabsContent value="accounting">
          <AccountingTab
            deposits={deposits}
            withdrawals={withdrawals}
            accountingSubTab={accountingSubTab}
            onAccountingSubTabChange={setAccountingSubTab}
            onSelectTransaction={(transaction, type) => {
              setSelectedTransaction(transaction);
              setTransactionType(type);
            }}
          />
        </TabsContent>
      </Tabs>

      {/* Transaction Detail Modal */}
      <TransactionDetailModal
        transaction={selectedTransaction}
        type={transactionType}
        onClose={() => setSelectedTransaction(null)}
      />

      {/* Service Modal */}
      <ServiceModal
        isOpen={isServiceModalOpen}
        onClose={() => setIsServiceModalOpen(false)}
        companyId={id}
      />
    </div>
  );
}
