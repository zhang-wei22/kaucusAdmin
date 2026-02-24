import { useState } from "react";
import {
  Send,
  Building2,
  Calendar,
  Download,
  Plus,
  CheckCircle,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Payout {
  id: string;
  recipient: string;
  recipientType: "broker" | "dealer" | "issuing_house" | "market_maker";
  amount: string;
  currency: string;
  method: "bank_transfer" | "crypto" | "wire";
  status: "completed" | "pending" | "processing" | "failed";
  requestDate: string;
  processedDate?: string;
  bankDetails: {
    bankName: string;
    accountNumber: string;
    routingNumber: string;
  };
}

const payouts: Payout[] = [
  {
    id: "PO001",
    recipient: "Meridian Capital",
    recipientType: "broker",
    amount: "$125,450.00",
    currency: "USD",
    method: "bank_transfer",
    status: "completed",
    requestDate: "2025-01-28",
    processedDate: "2025-01-29",
    bankDetails: {
      bankName: "First National Bank",
      accountNumber: "****4521",
      routingNumber: "021000089",
    },
  },
  {
    id: "PO002",
    recipient: "Atlas Securities",
    recipientType: "broker",
    amount: "$89,200.00",
    currency: "USD",
    method: "wire",
    status: "processing",
    requestDate: "2025-01-30",
    bankDetails: {
      bankName: "Standard Bank",
      accountNumber: "****7832",
      routingNumber: "082000073",
    },
  },
  {
    id: "PO003",
    recipient: "Gold Coast Trading",
    recipientType: "dealer",
    amount: "$45,670.00",
    currency: "USD",
    method: "bank_transfer",
    status: "pending",
    requestDate: "2025-01-31",
    bankDetails: {
      bankName: "GTBank",
      accountNumber: "****9012",
      routingNumber: "058000001",
    },
  },
  {
    id: "PO004",
    recipient: "Sahara Market Makers",
    recipientType: "market_maker",
    amount: "$234,890.00",
    currency: "USD",
    method: "crypto",
    status: "completed",
    requestDate: "2025-01-27",
    processedDate: "2025-01-27",
    bankDetails: {
      bankName: "Crypto Wallet",
      accountNumber: "0x742d...8eAb2",
      routingNumber: "N/A",
    },
  },
  {
    id: "PO005",
    recipient: "Nile Issuing House",
    recipientType: "issuing_house",
    amount: "$67,300.00",
    currency: "USD",
    method: "bank_transfer",
    status: "failed",
    requestDate: "2025-01-29",
    bankDetails: {
      bankName: "Commercial Bank Egypt",
      accountNumber: "****3456",
      routingNumber: "045000001",
    },
  },
];

const payoutHistory = [
  { month: "Aug", amount: 450000 },
  { month: "Sep", amount: 520000 },
  { month: "Oct", amount: 480000 },
  { month: "Nov", amount: 610000 },
  { month: "Dec", amount: 720000 },
  { month: "Jan", amount: 562510 },
];

export default function Payouts() {
  const [selectedPayout, setSelectedPayout] = useState<Payout | null>(null);

  const totalPayouts = payouts.reduce(
    (sum, p) => sum + parseFloat(p.amount.replace(/[$,]/g, "")),
    0,
  );
  const pendingPayouts = payouts
    .filter((p) => p.status === "pending" || p.status === "processing")
    .reduce((sum, p) => sum + parseFloat(p.amount.replace(/[$,]/g, "")), 0);

  const getMethodLabel = (method: string) => {
    const labels: Record<string, string> = {
      bank_transfer: "Bank Transfer",
      wire: "Wire Transfer",
      crypto: "Cryptocurrency",
    };
    return labels[method] || method;
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      broker: "Broker",
      dealer: "Dealer",
      issuing_house: "Issuing House",
      market_maker: "Market Maker",
    };
    return labels[type] || type;
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Send size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${(totalPayouts / 1000).toFixed(0)}K
                </p>
                <p className="text-sm text-muted-foreground">Total Payouts</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Clock size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${(pendingPayouts / 1000).toFixed(0)}K
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <CheckCircle size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {payouts.filter((p) => p.status === "completed").length}
                </p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <Building2 size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {payouts.length}
                </p>
                <p className="text-sm text-muted-foreground">Total Requests</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payout Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Payout Volume</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={payoutHistory}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [
                    `$${value.toLocaleString()}`,
                    "Payouts",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success)/0.2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <h3 className="font-semibold text-foreground">Payout Requests</h3>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            New Payout
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg text-sm hover:bg-muted transition-colors">
            <Calendar size={14} />
            Date Range
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg text-sm hover:bg-muted transition-colors">
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Payouts Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Recipient
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Method
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Request Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {payouts.map((payout) => (
                  <tr
                    key={payout.id}
                    onClick={() => setSelectedPayout(payout)}
                    className="border-b border-border last:border-0 hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-foreground">
                      {payout.recipient}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {getTypeLabel(payout.recipientType)}
                    </td>
                    <td className="py-4 px-4 font-semibold text-foreground">
                      {payout.amount}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
                        {getMethodLabel(payout.method)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          payout.status === "completed"
                            ? "success"
                            : payout.status === "failed"
                              ? "destructive"
                              : payout.status === "processing"
                                ? "info"
                                : "warning"
                        }
                        dot
                      >
                        {payout.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {payout.requestDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Payout Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedPayout}
        onClose={() => setSelectedPayout(null)}
        title={selectedPayout?.recipient}
        subtitle={
          selectedPayout
            ? getTypeLabel(selectedPayout.recipientType)
            : undefined
        }
        width="lg"
      >
        {selectedPayout && (
          <div className="p-6 space-y-6">
            {/* Amount & Status */}
            <Card
              className={`${
                selectedPayout.status === "completed"
                  ? "bg-success/5 border-success/20"
                  : selectedPayout.status === "failed"
                    ? "bg-destructive/5 border-destructive/20"
                    : "bg-warning/5 border-warning/20"
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Payout Amount
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      {selectedPayout.amount}
                    </p>
                  </div>
                  <StatusBadge
                    variant={
                      selectedPayout.status === "completed"
                        ? "success"
                        : selectedPayout.status === "failed"
                          ? "destructive"
                          : selectedPayout.status === "processing"
                            ? "info"
                            : "warning"
                    }
                    dot
                  >
                    {selectedPayout.status}
                  </StatusBadge>
                </div>
              </CardContent>
            </Card>

            {/* Bank Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Payment Method
                  </span>
                  <span className="font-medium text-foreground">
                    {getMethodLabel(selectedPayout.method)}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Bank Name
                  </span>
                  <span className="font-medium text-foreground">
                    {selectedPayout.bankDetails.bankName}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Account Number
                  </span>
                  <span className="font-medium text-foreground font-mono">
                    {selectedPayout.bankDetails.accountNumber}
                  </span>
                </div>
                {selectedPayout.bankDetails.routingNumber !== "N/A" && (
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span className="text-sm text-muted-foreground">
                      Routing Number
                    </span>
                    <span className="font-medium text-foreground font-mono">
                      {selectedPayout.bankDetails.routingNumber}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Timeline */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Request Date</p>
                <p className="font-medium text-foreground">
                  {selectedPayout.requestDate}
                </p>
              </div>
              {selectedPayout.processedDate && (
                <div className="p-4 bg-muted/50 rounded-xl">
                  <p className="text-xs text-muted-foreground">
                    Processed Date
                  </p>
                  <p className="font-medium text-foreground">
                    {selectedPayout.processedDate}
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            {selectedPayout.status === "pending" && (
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Approve & Process
                </button>
                <button className="px-4 py-3 border border-destructive text-destructive rounded-lg font-medium hover:bg-destructive/10 transition-colors">
                  Reject
                </button>
              </div>
            )}
            {selectedPayout.status === "failed" && (
              <button className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Retry Payout
              </button>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
