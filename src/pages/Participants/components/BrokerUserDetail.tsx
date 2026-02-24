import { useEffect, useState } from "react";
import {
  ArrowLeft,
  User,
  Wallet,
  TrendingUp,
  FileCheck,
  Receipt,
  Calendar,
  Mail,
  Phone,
  Shield,
  Clock,
  Activity,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import type { BrokerUser } from "@/lib/mock-data";
import { GET_USER_BALANCES } from "@/features/brokerDetail";
import type { UserBalancesData } from "@/features/brokerDetail";

// Extended user data with more fields
interface ExtendedBrokerUser extends BrokerUser {
  fullName?: string;
  brokerNumber?: string;
  smartAccountBalance?: number;
  dateRegistered?: string;
  lastLoggedIn?: string;
  kycStatus?: "pending" | "approved" | "rejected";
  assets?: UserAsset[];
  trades?: UserTrade[];
  transactions?: UserTransaction[];
  kycDocuments?: KycDocument[];
}

interface UserAsset {
  id: string;
  symbol: string;
  name: string;
  balance: number;
  available: number;
  locked: number;
  value: number;
}

interface UserTrade {
  id: string;
  pair: string;
  type: "buy" | "sell";
  price: number;
  quantity: number;
  total: number;
  status: "completed" | "pending" | "cancelled";
  createdAt: string;
}

interface UserTransaction {
  id: string;
  type: "deposit" | "withdrawal";
  asset: string;
  amount: number;
  fee: number;
  status: "completed" | "pending" | "failed";
  createdAt: string;
  txHash?: string;
}

interface KycDocument {
  id: string;
  type: string;
  name: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  reviewedAt?: string;
  fileUrl?: string;
}

// Mock extended data
const mockUserAssets: UserAsset[] = [
  {
    id: "A1",
    symbol: "USD",
    name: "US Dollar",
    balance: 15420.5,
    available: 14920.5,
    locked: 500,
    value: 15420.5,
  },
  {
    id: "A2",
    symbol: "BTC",
    name: "Bitcoin",
    balance: 0.5234,
    available: 0.5234,
    locked: 0,
    value: 22015.23,
  },
  {
    id: "A3",
    symbol: "ETH",
    name: "Ethereum",
    balance: 3.125,
    available: 2.5,
    locked: 0.625,
    value: 7812.5,
  },
  {
    id: "A4",
    symbol: "USDT",
    name: "Tether",
    balance: 5000.0,
    available: 5000.0,
    locked: 0,
    value: 5000.0,
  },
];

const mockSmartAccountAssets: UserAsset[] = [
  {
    id: "SA1",
    symbol: "USD",
    name: "US Dollar",
    balance: 8500.0,
    available: 8500.0,
    locked: 0,
    value: 8500.0,
  },
  {
    id: "SA2",
    symbol: "BTC",
    name: "Bitcoin",
    balance: 0.25,
    available: 0.25,
    locked: 0,
    value: 10500.0,
  },
  {
    id: "SA3",
    symbol: "NGN",
    name: "Nigerian Naira",
    balance: 2500000,
    available: 2500000,
    locked: 0,
    value: 1650.0,
  },
];

const mockUserTrades: UserTrade[] = [
  {
    id: "T1",
    pair: "BTC/USD",
    type: "buy",
    price: 42150.0,
    quantity: 0.1,
    total: 4215.0,
    status: "completed",
    createdAt: "2025-01-29T10:30:00Z",
  },
  {
    id: "T2",
    pair: "ETH/USD",
    type: "sell",
    price: 2455.0,
    quantity: 0.5,
    total: 1227.5,
    status: "completed",
    createdAt: "2025-01-28T14:15:00Z",
  },
  {
    id: "T3",
    pair: "BTC/USD",
    type: "buy",
    price: 41800.0,
    quantity: 0.25,
    total: 10450.0,
    status: "completed",
    createdAt: "2025-01-27T09:00:00Z",
  },
  {
    id: "T4",
    pair: "ETH/USD",
    type: "buy",
    price: 2380.0,
    quantity: 1.0,
    total: 2380.0,
    status: "pending",
    createdAt: "2025-01-26T16:45:00Z",
  },
];

const mockUserTransactions: UserTransaction[] = [
  {
    id: "TX1",
    type: "deposit",
    asset: "USD",
    amount: 5000.0,
    fee: 0,
    status: "completed",
    createdAt: "2025-01-28T12:00:00Z",
  },
  {
    id: "TX2",
    type: "withdrawal",
    asset: "BTC",
    amount: 0.1,
    fee: 0.0001,
    status: "completed",
    createdAt: "2025-01-27T09:30:00Z",
    txHash: "0x1234...abcd",
  },
  {
    id: "TX3",
    type: "deposit",
    asset: "ETH",
    amount: 2.0,
    fee: 0,
    status: "completed",
    createdAt: "2025-01-25T15:00:00Z",
    txHash: "0x5678...efgh",
  },
  {
    id: "TX4",
    type: "withdrawal",
    asset: "USDT",
    amount: 1000.0,
    fee: 1.0,
    status: "pending",
    createdAt: "2025-01-29T08:00:00Z",
  },
];

const mockKycDocuments: KycDocument[] = [
  {
    id: "KYC1",
    type: "identity",
    name: "Passport",
    status: "approved",
    submittedAt: "2024-06-15T10:00:00Z",
    reviewedAt: "2024-06-16T14:30:00Z",
  },
  {
    id: "KYC2",
    type: "address",
    name: "Utility Bill",
    status: "approved",
    submittedAt: "2024-06-15T10:05:00Z",
    reviewedAt: "2024-06-16T14:35:00Z",
  },
  {
    id: "KYC3",
    type: "selfie",
    name: "Selfie with ID",
    status: "approved",
    submittedAt: "2024-06-15T10:10:00Z",
    reviewedAt: "2024-06-16T14:40:00Z",
  },
];

interface BrokerUserDetailProps {
  user: BrokerUser;
  onBack: () => void;
}

export default function BrokerUserDetail({
  user,
  onBack,
}: BrokerUserDetailProps) {
  const [activeTab, setActiveTab] = useState("info");
  const [tradeFilter, setTradeFilter] = useState<string>("");
  const [userBalances, setUserBalances] = useState<UserBalancesData | null>(
    null,
  );
  const [isLoadingBalances, setIsLoadingBalances] = useState(false);

  // Fetch user balances from API
  useEffect(() => {
    const fetchBalances = async () => {
      setIsLoadingBalances(true);
      const balances = await GET_USER_BALANCES(user.uid, user.brokerId);
      setUserBalances(balances);
      setIsLoadingBalances(false);
    };

    fetchBalances();
  }, [user.uid, user.brokerId]);

  // Extend user with mock data
  const extendedUser: ExtendedBrokerUser = {
    ...user,
    fullName: user.username ? `${user.username} (Full Name)` : "N/A",
    brokerNumber: `BRK-${user.brokerId.slice(-6)}`,
    smartAccountBalance: 20650.0,
    dateRegistered: user.createdAt,
    lastLoggedIn: user.lastLogin,
    kycStatus:
      user.kycLevel >= 3
        ? "approved"
        : user.kycLevel >= 1
          ? "pending"
          : "pending",
    assets: mockUserAssets,
    trades: mockUserTrades,
    transactions: mockUserTransactions,
    kycDocuments: mockKycDocuments,
  };

  const filteredTrades = tradeFilter
    ? extendedUser.trades?.filter(
        (t) =>
          new Date(t.createdAt).toDateString() ===
          new Date(tradeFilter).toDateString(),
      )
    : extendedUser.trades;

  const totalBrokerBalance = mockUserAssets.reduce(
    (acc, a) => acc + a.value,
    0,
  );
  const totalSmartBalance = mockSmartAccountAssets.reduce(
    (acc, a) => acc + a.value,
    0,
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <ArrowLeft size={20} className="text-muted-foreground" />
        </button>
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <User size={24} className="text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              {user.username || user.email}
            </h2>
            <div className="flex items-center gap-3 mt-1">
              <StatusBadge variant={getStatusVariant(user.status)} dot>
                {user.status}
              </StatusBadge>
              <span className="text-sm text-muted-foreground font-mono">
                {user.KaucusNumber}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Wallet size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">
                  ${totalBrokerBalance.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">Broker Balance</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Activity size={18} className="text-success" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">
                  ${totalSmartBalance.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">Smart Account</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Shield size={18} className="text-warning" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">
                  Level {user.kycLevel}
                </p>
                <p className="text-xs text-muted-foreground">KYC Level</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <TrendingUp size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground">
                  {extendedUser.trades?.length || 0}
                </p>
                <p className="text-xs text-muted-foreground">Total Trades</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="info" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full justify-start">
          <TabsTrigger value="info" className="gap-2">
            <User size={16} />
            Info
          </TabsTrigger>
          <TabsTrigger value="assets" className="gap-2">
            <Wallet size={16} />
            Assets
          </TabsTrigger>
          <TabsTrigger value="trades" className="gap-2">
            <TrendingUp size={16} />
            Trades
          </TabsTrigger>
          <TabsTrigger value="transactions" className="gap-2">
            <Receipt size={16} />
            Transactions
          </TabsTrigger>
          <TabsTrigger value="kyc" className="gap-2">
            <FileCheck size={16} />
            KYC
          </TabsTrigger>
        </TabsList>

        {/* Info Tab */}
        <TabsContent value="info">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground uppercase">
                      Full Name
                    </label>
                    <p className="font-medium text-foreground mt-1">
                      {extendedUser.fullName}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase">
                      Username
                    </label>
                    <p className="font-medium text-foreground mt-1">
                      {user.username || "N/A"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <Mail size={16} className="text-muted-foreground" />
                  <span className="text-sm">{user.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-muted-foreground" />
                  <span className="text-sm">
                    {user.phone || "Not provided"}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Platform Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Account Number
                  </span>
                  <span className="font-mono text-sm">
                    {user.accountNumber}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Kaucus Number
                  </span>
                  <span className="font-mono text-sm">{user.KaucusNumber}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Broker Number
                  </span>
                  <span className="font-mono text-sm">
                    {extendedUser.brokerNumber}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">
                    Broker Name
                  </span>
                  <span className="text-sm font-medium">{user.brokerName}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Account Balances</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      Broker Balance
                    </span>
                    <span className="text-xl font-bold text-foreground">
                      ${totalBrokerBalance.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-success/5 rounded-lg border border-success/20">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      Kaucus Ecosystem Balance
                    </span>
                    <span className="text-xl font-bold text-foreground">
                      ${totalSmartBalance.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Smart Account
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Date Registered
                    </span>
                  </div>
                  <span className="text-sm font-medium">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Last Login
                    </span>
                  </div>
                  <span className="text-sm font-medium">
                    {new Date(user.lastLogin).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <StatusBadge variant={getStatusVariant(user.status)} dot>
                    {user.status === "active"
                      ? "Active"
                      : user.status === "pending"
                        ? "Pending KYC Approval"
                        : user.status}
                  </StatusBadge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Assets Tab */}
        <TabsContent value="assets">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">User Assets</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {/* Display API balances if available */}
              {userBalances && userBalances.hasBalances ? (
                <div className="space-y-4">
                  {userBalances.balances.map((balance, idx) => (
                    <div
                      key={idx}
                      className="border border-border rounded-lg p-4"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">
                            Available
                          </p>
                          <p className="text-lg font-semibold text-foreground">
                            ₦{balance.available.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">
                            Locked
                          </p>
                          <p className="text-lg font-semibold text-foreground">
                            ₦{balance.locked.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">
                            Balance
                          </p>
                          <p className="text-lg font-semibold text-foreground">
                            ₦{balance.balance.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">
                            Value
                          </p>
                          <p className="text-lg font-semibold text-foreground">
                            ₦{balance.value.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-border">
                        <p className="text-xs text-muted-foreground">
                          Currency: {balance.currency}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="mt-6 p-4 bg-muted/50 rounded-lg flex justify-between items-center">
                    <span className="font-medium text-foreground">
                      Total Value
                    </span>
                    <span className="text-xl font-bold text-foreground">
                      ₦{userBalances.total.toLocaleString()}
                    </span>
                  </div>
                </div>
              ) : userBalances && !userBalances.hasBalances ? (
                <div className="py-12 text-center">
                  <Wallet className="w-16 h-16 mx-auto text-muted-foreground/40 mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No Balances Found
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    This user does not have any balances on record. They may
                    need to complete account setup or make their first deposit.
                  </p>
                </div>
              ) : isLoadingBalances ? (
                <div className="py-12 text-center">
                  <RefreshCw className="w-8 h-8 mx-auto text-muted-foreground/60 mb-3 animate-spin" />
                  <p className="text-sm text-muted-foreground">
                    Loading balances...
                  </p>
                </div>
              ) : (
                <div className="py-12 text-center">
                  <Wallet className="w-16 h-16 mx-auto text-muted-foreground/40 mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Unable to Load Balances
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    There was an error loading the balance information. Please
                    try again later.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trades Tab */}
        <TabsContent value="trades">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Trade History</CardTitle>
                <input
                  type="date"
                  value={tradeFilter}
                  onChange={(e) => setTradeFilter(e.target.value)}
                  className="px-3 py-2 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Pair
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Type
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                        Price
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                        Quantity
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                        Total
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTrades?.map((trade) => (
                      <tr
                        key={trade.id}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                      >
                        <td className="py-4 px-4 font-medium">{trade.pair}</td>
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                              trade.type === "buy"
                                ? "bg-success/10 text-success"
                                : "bg-destructive/10 text-destructive"
                            }`}
                          >
                            {trade.type === "buy" ? (
                              <ArrowDownLeft size={12} />
                            ) : (
                              <ArrowUpRight size={12} />
                            )}
                            {trade.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          ${trade.price.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 text-right">
                          {trade.quantity}
                        </td>
                        <td className="py-4 px-4 text-right font-medium">
                          ${trade.total.toLocaleString()}
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge
                            variant={getStatusVariant(trade.status)}
                            dot
                          >
                            {trade.status}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {new Date(trade.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Transactions Tab */}
        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Type
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Asset
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                        Amount
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                        Fee
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Tx Hash
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {extendedUser.transactions?.map((tx) => (
                      <tr
                        key={tx.id}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                              tx.type === "deposit"
                                ? "bg-success/10 text-success"
                                : "bg-warning/10 text-warning"
                            }`}
                          >
                            {tx.type === "deposit" ? (
                              <ArrowDownLeft size={12} />
                            ) : (
                              <ArrowUpRight size={12} />
                            )}
                            {tx.type.charAt(0).toUpperCase() + tx.type.slice(1)}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-medium">{tx.asset}</td>
                        <td className="py-4 px-4 text-right font-medium">
                          {tx.amount.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground">
                          {tx.fee}
                        </td>
                        <td className="py-4 px-4">
                          <StatusBadge
                            variant={getStatusVariant(tx.status)}
                            dot
                          >
                            {tx.status}
                          </StatusBadge>
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-muted-foreground">
                          {tx.txHash || "-"}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {new Date(tx.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* KYC Tab */}
        <TabsContent value="kyc">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">KYC Documents</CardTitle>
                <StatusBadge
                  variant={getStatusVariant(
                    extendedUser.kycStatus || "pending",
                  )}
                  dot
                >
                  KYC {extendedUser.kycStatus?.toUpperCase()}
                </StatusBadge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {extendedUser.kycDocuments?.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-primary/10">
                        <FileCheck size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {doc.name}
                        </p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {doc.type} Document
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">
                          Submitted
                        </p>
                        <p className="text-sm font-medium">
                          {new Date(doc.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <StatusBadge variant={getStatusVariant(doc.status)} dot>
                        {doc.status}
                      </StatusBadge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
