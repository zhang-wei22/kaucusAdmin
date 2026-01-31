import { useState } from "react";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Send,
  Download,
  Copy,
  ExternalLink,
  TrendingUp,
  Shield,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface TreasuryWallet {
  id: string;
  name: string;
  currency: string;
  balance: string;
  balanceUsd: string;
  address: string;
  network: string;
  status: "active" | "locked" | "pending";
  lastActivity: string;
}

const treasuryWallets: TreasuryWallet[] = [
  {
    id: "W001",
    name: "Main Treasury",
    currency: "USDT",
    balance: "5,234,567.89",
    balanceUsd: "$5,234,567.89",
    address: "0x742d35Cc6634C0532925a3b844Bc9e7595f8eAb2",
    network: "Ethereum",
    status: "active",
    lastActivity: "2 mins ago",
  },
  {
    id: "W002",
    name: "Hot Wallet",
    currency: "ETH",
    balance: "1,234.5678",
    balanceUsd: "$3,456,789.00",
    address: "0x8fD00f170FDf3772C5ebdCD90bF257316c69BA45",
    network: "Ethereum",
    status: "active",
    lastActivity: "5 mins ago",
  },
  {
    id: "W003",
    name: "Cold Storage",
    currency: "BTC",
    balance: "125.45678",
    balanceUsd: "$5,123,456.00",
    address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    network: "Bitcoin",
    status: "locked",
    lastActivity: "3 days ago",
  },
  {
    id: "W004",
    name: "Settlement Pool",
    currency: "USDC",
    balance: "2,345,678.00",
    balanceUsd: "$2,345,678.00",
    address: "0x9876543210fedcba9876543210fedcba98765432",
    network: "Polygon",
    status: "active",
    lastActivity: "1 hour ago",
  },
  {
    id: "W005",
    name: "Reserve Fund",
    currency: "USDT",
    balance: "10,000,000.00",
    balanceUsd: "$10,000,000.00",
    address: "0xabcdef1234567890abcdef1234567890abcdef12",
    network: "Ethereum",
    status: "locked",
    lastActivity: "7 days ago",
  },
];

const balanceHistory = [
  { date: "Jan 1", balance: 15000000 },
  { date: "Jan 7", balance: 16200000 },
  { date: "Jan 14", balance: 17500000 },
  { date: "Jan 21", balance: 19200000 },
  { date: "Jan 28", balance: 20500000 },
  { date: "Feb 4", balance: 21160490 },
];

const recentTransfers = [
  {
    id: "T001",
    type: "outgoing",
    amount: "$500,000",
    from: "Main Treasury",
    to: "Hot Wallet",
    date: "2025-01-30 14:32",
    status: "completed",
  },
  {
    id: "T002",
    type: "incoming",
    amount: "$1,200,000",
    from: "External",
    to: "Main Treasury",
    date: "2025-01-30 12:15",
    status: "completed",
  },
  {
    id: "T003",
    type: "outgoing",
    amount: "$250,000",
    from: "Settlement Pool",
    to: "Broker Payout",
    date: "2025-01-29 16:45",
    status: "pending",
  },
];

export default function WalletsTreasury() {
  const [selectedWallet, setSelectedWallet] = useState<TreasuryWallet | null>(
    null,
  );
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferType, setTransferType] = useState<
    "send" | "withdraw" | "liquidity"
  >("send");
  const [isProcessing, setIsProcessing] = useState(false);

  const totalBalance = treasuryWallets.reduce((sum, w) => {
    return sum + parseFloat(w.balanceUsd.replace(/[$,]/g, ""));
  }, 0);

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
  };

  const handleTransferAction = async () => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsProcessing(false);
    setShowTransferModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Total Balance Card */}
      <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-primary/20 rounded-2xl">
                <Wallet size={32} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Treasury Balance
                </p>
                <p className="text-3xl font-bold text-foreground">
                  $
                  {totalBalance.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setTransferType("send");
                  setShowTransferModal(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                <Send size={16} />
                Transfer Funds
              </button>
              <button
                onClick={() => {
                  setTransferType("liquidity");
                  setShowTransferModal(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg text-sm font-medium hover:bg-accent/80 transition-colors"
              >
                <RefreshCw size={16} />
                Add Liquidity
              </button>
              <button
                onClick={() => {
                  setTransferType("withdraw");
                  setShowTransferModal(true);
                }}
                className="flex items-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors"
              >
                <Download size={16} />
                Withdraw
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Balance Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={18} />
            Treasury Balance History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={balanceHistory}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="date"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(v) => `$${(v / 1000000).toFixed(0)}M`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [
                    `$${value.toLocaleString()}`,
                    "Balance",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary)/0.2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Wallets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {treasuryWallets.map((wallet) => (
          <Card
            key={wallet.id}
            className="hover-lift cursor-pointer"
            onClick={() => setSelectedWallet(wallet)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent rounded-lg">
                    <Wallet size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {wallet.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {wallet.network}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  variant={
                    wallet.status === "active"
                      ? "success"
                      : wallet.status === "locked"
                        ? "warning"
                        : "info"
                  }
                  dot
                >
                  {wallet.status}
                </StatusBadge>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {wallet.currency} Balance
                  </p>
                  <p className="text-xl font-bold text-foreground">
                    {wallet.balance}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {wallet.balanceUsd}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <code className="bg-muted px-2 py-1 rounded truncate max-w-[180px]">
                    {wallet.address}
                  </code>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyAddress(wallet.address);
                    }}
                    className="p-1 hover:bg-muted rounded"
                  >
                    <Copy size={12} />
                  </button>
                </div>

                <p className="text-xs text-muted-foreground">
                  Last activity: {wallet.lastActivity}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Transfers */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transfers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentTransfers.map((transfer) => (
              <div
                key={transfer.id}
                className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      transfer.type === "incoming"
                        ? "bg-success/10"
                        : "bg-warning/10"
                    }`}
                  >
                    {transfer.type === "incoming" ? (
                      <ArrowDownRight size={18} className="text-success" />
                    ) : (
                      <ArrowUpRight size={18} className="text-warning" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {transfer.amount}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {transfer.from} → {transfer.to}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge
                    variant={
                      transfer.status === "completed" ? "success" : "warning"
                    }
                  >
                    {transfer.status}
                  </StatusBadge>
                  <p className="text-xs text-muted-foreground mt-1">
                    {transfer.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Wallet Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedWallet}
        onClose={() => setSelectedWallet(null)}
        title={selectedWallet?.name}
        subtitle={selectedWallet?.network}
        width="lg"
      >
        {selectedWallet && (
          <div className="p-6 space-y-6">
            {/* Balance */}
            <Card className="bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {selectedWallet.currency} Balance
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {selectedWallet.balance}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {selectedWallet.balanceUsd}
                    </p>
                  </div>
                  <StatusBadge
                    variant={
                      selectedWallet.status === "active"
                        ? "success"
                        : selectedWallet.status === "locked"
                          ? "warning"
                          : "info"
                    }
                    dot
                  >
                    {selectedWallet.status}
                  </StatusBadge>
                </div>
              </CardContent>
            </Card>

            {/* Address */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">
                Wallet Address
              </p>
              <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                <code className="text-sm text-foreground flex-1 truncate">
                  {selectedWallet.address}
                </code>
                <button
                  onClick={() => handleCopyAddress(selectedWallet.address)}
                  className="p-2 hover:bg-background rounded"
                >
                  <Copy size={14} className="text-muted-foreground" />
                </button>
                <a
                  href={`https://etherscan.io/address/${selectedWallet.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-background rounded"
                >
                  <ExternalLink size={14} className="text-muted-foreground" />
                </a>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground">Network</p>
                <p className="font-medium text-foreground">
                  {selectedWallet.network}
                </p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground">Last Activity</p>
                <p className="font-medium text-foreground">
                  {selectedWallet.lastActivity}
                </p>
              </div>
            </div>

            {/* Security */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Shield size={20} className="text-success" />
                  <div>
                    <p className="font-medium text-foreground">
                      Security Status
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Multi-sig enabled • 3 of 5 signatures required
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <button className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                <Send size={16} />
                Transfer From This Wallet
              </button>
              {selectedWallet.status === "locked" && (
                <button className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                  <RefreshCw size={16} />
                  Request Unlock
                </button>
              )}
            </div>
          </div>
        )}
      </SideDrawer>

      {/* Transfer Modal */}
      <ConfirmationModal
        isOpen={showTransferModal}
        onClose={() => setShowTransferModal(false)}
        onConfirm={handleTransferAction}
        title={
          transferType === "send"
            ? "Transfer Funds"
            : transferType === "liquidity"
              ? "Add Liquidity"
              : "Withdraw Funds"
        }
        type={transferType === "withdraw" ? "warning" : "info"}
        message={`Are you sure you want to ${
          transferType === "send"
            ? "transfer funds between wallets"
            : transferType === "liquidity"
              ? "add liquidity to the treasury"
              : "withdraw funds from the treasury"
        }?`}
        confirmText={isProcessing ? "Processing..." : "Confirm"}
        isLoading={isProcessing}
      />
    </div>
  );
}
