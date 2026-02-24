import { useState } from "react";
import {
  Percent,
  Building2,
  TrendingUp,
  Download,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface BrokerFee {
  id: string;
  broker: string;
  tradingVolume: string;
  feeRate: string;
  grossFees: string;
  platformShare: string;
  brokerShare: string;
  period: string;
  status: "settled" | "pending" | "processing";
  settlementDate: string;
}

const brokerFees: BrokerFee[] = [
  {
    id: "BF001",
    broker: "Meridian Capital",
    tradingVolume: "$4,250,000",
    feeRate: "0.15%",
    grossFees: "$6,375",
    platformShare: "$1,912.50",
    brokerShare: "$4,462.50",
    period: "January 2025",
    status: "settled",
    settlementDate: "2025-02-01",
  },
  {
    id: "BF002",
    broker: "Atlas Securities",
    tradingVolume: "$8,120,000",
    feeRate: "0.12%",
    grossFees: "$9,744",
    platformShare: "$2,923.20",
    brokerShare: "$6,820.80",
    period: "January 2025",
    status: "settled",
    settlementDate: "2025-02-01",
  },
  {
    id: "BF003",
    broker: "Sahara Investments",
    tradingVolume: "$2,890,000",
    feeRate: "0.18%",
    grossFees: "$5,202",
    platformShare: "$1,560.60",
    brokerShare: "$3,641.40",
    period: "January 2025",
    status: "pending",
    settlementDate: "2025-02-05",
  },
  {
    id: "BF004",
    broker: "Gold Coast Trading",
    tradingVolume: "$5,670,000",
    feeRate: "0.15%",
    grossFees: "$8,505",
    platformShare: "$2,551.50",
    brokerShare: "$5,953.50",
    period: "January 2025",
    status: "processing",
    settlementDate: "2025-02-03",
  },
];

const brokerVolumeData = [
  { name: "Meridian", volume: 4250 },
  { name: "Atlas", volume: 8120 },
  { name: "Sahara", volume: 2890 },
  { name: "Gold Coast", volume: 5670 },
  { name: "Nile", volume: 3450 },
];

export default function BrokerFees() {
  const [selectedFee, setSelectedFee] = useState<BrokerFee | null>(null);

  const totalVolume = brokerFees.reduce(
    (sum, f) => sum + parseFloat(f.tradingVolume.replace(/[$,]/g, "")),
    0,
  );
  const totalPlatformShare = brokerFees.reduce(
    (sum, f) => sum + parseFloat(f.platformShare.replace(/[$,]/g, "")),
    0,
  );

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Building2 size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {brokerFees.length}
                </p>
                <p className="text-sm text-muted-foreground">Active Brokers</p>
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
                  ${(totalVolume / 1000000).toFixed(1)}M
                </p>
                <p className="text-sm text-muted-foreground">Total Volume</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Percent size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">0.15%</p>
                <p className="text-sm text-muted-foreground">Avg Fee Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <TrendingUp size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${totalPlatformShare.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">Platform Share</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Volume Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={18} />
            Broker Trading Volume (in thousands)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={brokerVolumeData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(v) => `$${v}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [
                    `$${value.toLocaleString()}K`,
                    "Volume",
                  ]}
                />
                <Bar
                  dataKey="volume"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <h3 className="font-semibold text-foreground">
          Fee Breakdown by Broker
        </h3>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-lg text-sm hover:bg-muted transition-colors">
            <Calendar size={14} />
            January 2025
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
                    Broker
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Trading Volume
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Fee Rate
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Gross Fees
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Platform Share
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {brokerFees.map((fee) => (
                  <tr
                    key={fee.id}
                    onClick={() => setSelectedFee(fee)}
                    className="border-b border-border last:border-0 hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-foreground">
                      {fee.broker}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {fee.tradingVolume}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
                        {fee.feeRate}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      {fee.grossFees}
                    </td>
                    <td className="py-4 px-4 font-medium text-primary">
                      {fee.platformShare}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          fee.status === "settled"
                            ? "success"
                            : fee.status === "processing"
                              ? "info"
                              : "warning"
                        }
                        dot
                      >
                        {fee.status}
                      </StatusBadge>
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
        title={selectedFee?.broker}
        subtitle={`Fee breakdown for ${selectedFee?.period}`}
        width="lg"
      >
        {selectedFee && (
          <div className="p-6 space-y-6">
            {/* Summary */}
            <Card className="bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Trading Volume
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {selectedFee.tradingVolume}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Fee Rate</p>
                    <p className="text-2xl font-bold text-foreground">
                      {selectedFee.feeRate}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fee Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Fee Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Gross Fees
                  </span>
                  <span className="font-semibold text-foreground">
                    {selectedFee.grossFees}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Platform Share (30%)
                  </span>
                  <span className="font-semibold text-primary">
                    {selectedFee.platformShare}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-success/5 rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Broker Share (70%)
                  </span>
                  <span className="font-semibold text-success">
                    {selectedFee.brokerShare}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Period</p>
                <p className="font-medium text-foreground">
                  {selectedFee.period}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Settlement Date</p>
                <p className="font-medium text-foreground">
                  {selectedFee.settlementDate}
                </p>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between p-4 border border-border rounded-xl">
              <span className="text-sm font-medium text-foreground">
                Settlement Status
              </span>
              <StatusBadge
                variant={
                  selectedFee.status === "settled"
                    ? "success"
                    : selectedFee.status === "processing"
                      ? "info"
                      : "warning"
                }
                dot
              >
                {selectedFee.status}
              </StatusBadge>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
