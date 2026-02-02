import { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Calendar,
  Filter,
  Download,
  ArrowUpRight,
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

interface PlatformFee {
  id: string;
  entity: string;
  entityType: "broker" | "dealer" | "issuing_house" | "market_maker";
  feeType: "trading" | "listing" | "settlement" | "subscription";
  amount: string;
  currency: string;
  period: string;
  status: "paid" | "pending" | "overdue";
  dueDate: string;
  paidDate?: string;
}

const platformFees: PlatformFee[] = [
  {
    id: "PF001",
    entity: "Meridian Capital",
    entityType: "broker",
    feeType: "trading",
    amount: "$12,450.00",
    currency: "USD",
    period: "January 2025",
    status: "paid",
    dueDate: "2025-02-05",
    paidDate: "2025-02-01",
  },
  {
    id: "PF002",
    entity: "Atlas Securities",
    entityType: "broker",
    feeType: "subscription",
    amount: "$5,000.00",
    currency: "USD",
    period: "Q1 2025",
    status: "paid",
    dueDate: "2025-01-15",
    paidDate: "2025-01-10",
  },
  {
    id: "PF003",
    entity: "Nile Issuing House",
    entityType: "issuing_house",
    feeType: "listing",
    amount: "$25,000.00",
    currency: "USD",
    period: "IPO Listing Fee",
    status: "pending",
    dueDate: "2025-02-10",
  },
  {
    id: "PF004",
    entity: "Gold Coast Trading",
    entityType: "dealer",
    feeType: "settlement",
    amount: "$3,200.00",
    currency: "USD",
    period: "January 2025",
    status: "overdue",
    dueDate: "2025-01-25",
  },
  {
    id: "PF005",
    entity: "Sahara Market Makers",
    entityType: "market_maker",
    feeType: "trading",
    amount: "$18,750.00",
    currency: "USD",
    period: "January 2025",
    status: "paid",
    dueDate: "2025-02-05",
    paidDate: "2025-01-28",
  },
];

const revenueData = [
  { month: "Aug", revenue: 85000 },
  { month: "Sep", revenue: 92000 },
  { month: "Oct", revenue: 98000 },
  { month: "Nov", revenue: 110000 },
  { month: "Dec", revenue: 125000 },
  { month: "Jan", revenue: 142000 },
];

const stats = [
  { label: "Total Revenue (MTD)", value: "$142,000", change: "+13.6%" },
  { label: "Collected", value: "$128,500", change: "+15.2%" },
  { label: "Pending", value: "$10,200", change: "-8.4%" },
  { label: "Overdue", value: "$3,300", change: "-22.1%" },
];

export default function PlatformFees() {
  const [selectedFee, setSelectedFee] = useState<PlatformFee | null>(null);

  const getEntityTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      broker: "Broker",
      dealer: "Dealer",
      issuing_house: "Issuing House",
      market_maker: "Market Maker",
    };
    return labels[type] || type;
  };

  const getFeeTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      trading: "Trading Fee",
      listing: "Listing Fee",
      settlement: "Settlement Fee",
      subscription: "Subscription Fee",
    };
    return labels[type] || type;
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={stat.label} className="hover-lift">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {stat.value}
                  </p>
                </div>
                {idx === 0 && (
                  <div className="p-2 rounded-lg bg-primary/10">
                    <DollarSign size={20} className="text-primary" />
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1 mt-2 text-sm">
                <ArrowUpRight
                  size={14}
                  className={
                    stat.change.startsWith("+")
                      ? "text-success"
                      : "text-destructive"
                  }
                />
                <span
                  className={
                    stat.change.startsWith("+")
                      ? "text-success"
                      : "text-destructive"
                  }
                >
                  {stat.change}
                </span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={18} />
            Revenue Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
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
                    "Revenue",
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary)/0.2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <h3 className="font-semibold text-foreground">Fee Transactions</h3>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg text-sm hover:bg-muted transition-colors">
            <Calendar size={14} />
            Date Range
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg text-sm hover:bg-muted transition-colors">
            <Filter size={14} />
            Filters
          </button>
          <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg text-sm hover:bg-muted transition-colors">
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Fees Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Entity
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Fee Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Period
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Due Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {platformFees.map((fee) => (
                  <tr
                    key={fee.id}
                    onClick={() => setSelectedFee(fee)}
                    className="border-b border-border last:border-0 hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-foreground">
                      {fee.entity}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {getEntityTypeLabel(fee.entityType)}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
                        {getFeeTypeLabel(fee.feeType)}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      {fee.amount}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {fee.period}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          fee.status === "paid"
                            ? "success"
                            : fee.status === "overdue"
                              ? "destructive"
                              : "warning"
                        }
                        dot
                      >
                        {fee.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {fee.dueDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Fee Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedFee}
        onClose={() => setSelectedFee(null)}
        title={selectedFee?.entity}
        subtitle={
          selectedFee ? getFeeTypeLabel(selectedFee.feeType) : undefined
        }
        width="lg"
      >
        {selectedFee && (
          <div className="p-6 space-y-6">
            {/* Status */}
            <Card
              className={`${
                selectedFee.status === "paid"
                  ? "bg-success/5 border-success/20"
                  : selectedFee.status === "overdue"
                    ? "bg-destructive/5 border-destructive/20"
                    : "bg-warning/5 border-warning/20"
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-lg font-semibold text-foreground capitalize">
                      {selectedFee.status}
                    </p>
                  </div>
                  <p className="text-2xl font-bold text-foreground">
                    {selectedFee.amount}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Entity Type</p>
                <p className="font-medium text-foreground">
                  {getEntityTypeLabel(selectedFee.entityType)}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Fee Type</p>
                <p className="font-medium text-foreground">
                  {getFeeTypeLabel(selectedFee.feeType)}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Period</p>
                <p className="font-medium text-foreground">
                  {selectedFee.period}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Currency</p>
                <p className="font-medium text-foreground">
                  {selectedFee.currency}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Due Date</p>
                <p className="font-medium text-foreground">
                  {selectedFee.dueDate}
                </p>
              </div>
              {selectedFee.paidDate && (
                <div className="p-4 bg-muted/50 rounded-xl">
                  <p className="text-xs text-muted-foreground">Paid Date</p>
                  <p className="font-medium text-foreground">
                    {selectedFee.paidDate}
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            {selectedFee.status !== "paid" && (
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Record Payment
                </button>
                <button className="px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                  Send Reminder
                </button>
              </div>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
