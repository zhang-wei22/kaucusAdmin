import { Activity, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import type { ChartDataPoint } from "@/lib/mock-data";

interface AnalyticsTabProps {
  mockAnalyticsData: {
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
    avgRegistrationPerMonth: number;
    totalDeposits: number;
    totalWithdrawals: number;
    trades24h: number;
    volume24h: number;
    allTimeTrades: number;
    allTimeVolume: number;
  };
  mockVolumeData: ChartDataPoint[];
  mockTradesData: ChartDataPoint[];
}

export function AnalyticsTab({
  mockAnalyticsData,
  mockVolumeData,
  mockTradesData,
}: AnalyticsTabProps) {
  return (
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
            <p className="text-sm text-muted-foreground">Inactive Users</p>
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
            <p className="text-sm text-muted-foreground">Total Deposits</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              ${(mockAnalyticsData.totalDeposits / 1000000).toFixed(2)}M
            </p>
          </CardContent>
        </Card>
        <Card className="bg-warning/5 border-warning/20">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Withdrawals</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              ${(mockAnalyticsData.totalWithdrawals / 1000000).toFixed(2)}M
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
                <p className="text-sm text-muted-foreground">All Time Trades</p>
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
                <p className="text-sm text-muted-foreground">All Time Volume</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  ${(mockAnalyticsData.allTimeVolume / 1000000).toFixed(2)}M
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
            <CardTitle className="text-lg">Trading Volume (10 Days)</CardTitle>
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
            <CardTitle className="text-lg">Trade Count (10 Days)</CardTitle>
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
  );
}
