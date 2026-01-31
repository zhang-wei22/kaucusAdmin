import { useState } from "react";
import {
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  ArrowUpDown,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface TradingPair {
  id: string;
  baseAsset: string;
  quoteAsset: string;
  pair: string;
  lastPrice: string;
  change24h: number;
  high24h: string;
  low24h: string;
  volume24h: string;
  trades24h: number;
  status: "active" | "halted" | "maintenance";
  spread: string;
}

const tradingPairs: TradingPair[] = [
  {
    id: "SP001",
    baseAsset: "DANGCEM",
    quoteAsset: "NGN",
    pair: "DANGCEM/NGN",
    lastPrice: "₦4,520.00",
    change24h: 3.45,
    high24h: "₦4,650.00",
    low24h: "₦4,380.00",
    volume24h: "₦2.8B",
    trades24h: 12450,
    status: "active",
    spread: "0.12%",
  },
  {
    id: "SP002",
    baseAsset: "MTNN",
    quoteAsset: "NGN",
    pair: "MTNN/NGN",
    lastPrice: "₦16,850.00",
    change24h: -1.22,
    high24h: "₦17,100.00",
    low24h: "₦16,650.00",
    volume24h: "₦5.2B",
    trades24h: 28340,
    status: "active",
    spread: "0.08%",
  },
  {
    id: "SP003",
    baseAsset: "ZENITH",
    quoteAsset: "NGN",
    pair: "ZENITH/NGN",
    lastPrice: "₦3,245.00",
    change24h: 0.85,
    high24h: "₦3,290.00",
    low24h: "₦3,180.00",
    volume24h: "₦1.5B",
    trades24h: 8920,
    status: "active",
    spread: "0.15%",
  },
  {
    id: "SP004",
    baseAsset: "GTCO",
    quoteAsset: "NGN",
    pair: "GTCO/NGN",
    lastPrice: "₦4,890.00",
    change24h: 2.15,
    high24h: "₦4,950.00",
    low24h: "₦4,780.00",
    volume24h: "₦980M",
    trades24h: 5640,
    status: "active",
    spread: "0.10%",
  },
  {
    id: "SP005",
    baseAsset: "AIRTEL",
    quoteAsset: "NGN",
    pair: "AIRTEL/NGN",
    lastPrice: "₦2,150.00",
    change24h: 0,
    high24h: "₦2,180.00",
    low24h: "₦2,120.00",
    volume24h: "₦0",
    trades24h: 0,
    status: "halted",
    spread: "N/A",
  },
];

const priceHistory = [
  { time: "09:00", price: 4380 },
  { time: "10:00", price: 4420 },
  { time: "11:00", price: 4480 },
  { time: "12:00", price: 4520 },
  { time: "13:00", price: 4490 },
  { time: "14:00", price: 4550 },
  { time: "15:00", price: 4520 },
];

export default function SecondaryMarket() {
  const [selectedPair, setSelectedPair] = useState<TradingPair | null>(null);

  const totalVolume = 10.48; // Billions
  const totalTrades = 55350;
  const activeMarkets = tradingPairs.filter(
    (p) => p.status === "active",
  ).length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <ArrowUpDown size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {tradingPairs.length}
                </p>
                <p className="text-sm text-muted-foreground">Trading Pairs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Activity size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {activeMarkets}
                </p>
                <p className="text-sm text-muted-foreground">Active Markets</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <DollarSign size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ₦{totalVolume}B
                </p>
                <p className="text-sm text-muted-foreground">24h Volume</p>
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
                  {totalTrades.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">24h Trades</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Trading Pairs */}
      <Card>
        <CardHeader>
          <CardTitle>Trading Pairs</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Pair
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Last Price
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    24h Change
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    24h High
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    24h Low
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Volume
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Trades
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
                {tradingPairs.map((pair) => (
                  <tr
                    key={pair.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-foreground">
                      {pair.pair}
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      {pair.lastPrice}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`font-medium ${
                          pair.change24h > 0
                            ? "text-success"
                            : pair.change24h < 0
                              ? "text-destructive"
                              : "text-muted-foreground"
                        }`}
                      >
                        {pair.change24h > 0 ? "+" : ""}
                        {pair.change24h}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {pair.high24h}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {pair.low24h}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {pair.volume24h}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {pair.trades24h.toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          pair.status === "active"
                            ? "success"
                            : pair.status === "halted"
                              ? "warning"
                              : "info"
                        }
                        dot
                      >
                        {pair.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => setSelectedPair(pair)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                      >
                        <Eye size={16} className="text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pair Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedPair}
        onClose={() => setSelectedPair(null)}
        title={selectedPair?.pair}
        subtitle="Secondary Market"
        width="lg"
      >
        {selectedPair && (
          <div className="p-0 space-y-6">
            {/* Price */}
            <Card className="bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Last Price</p>
                    <p className="text-3xl font-bold text-foreground">
                      {selectedPair.lastPrice}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-lg font-semibold ${
                        selectedPair.change24h > 0
                          ? "text-success"
                          : selectedPair.change24h < 0
                            ? "text-destructive"
                            : "text-muted-foreground"
                      }`}
                    >
                      {selectedPair.change24h > 0 ? "+" : ""}
                      {selectedPair.change24h}%
                    </span>
                    <p className="text-sm text-muted-foreground">24h Change</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Price Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Price Chart (Today)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={priceHistory}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="hsl(var(--border))"
                      />
                      <XAxis
                        dataKey="time"
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                      />
                      <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h High</p>
                <p className="font-semibold text-success">
                  {selectedPair.high24h}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h Low</p>
                <p className="font-semibold text-destructive">
                  {selectedPair.low24h}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h Volume</p>
                <p className="font-semibold text-foreground">
                  {selectedPair.volume24h}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h Trades</p>
                <p className="font-semibold text-foreground">
                  {selectedPair.trades24h.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Spread</p>
                <p className="font-semibold text-foreground">
                  {selectedPair.spread}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Status</p>
                <StatusBadge
                  variant={
                    selectedPair.status === "active"
                      ? "success"
                      : selectedPair.status === "halted"
                        ? "warning"
                        : "info"
                  }
                >
                  {selectedPair.status}
                </StatusBadge>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              {selectedPair.status === "active" && (
                <button className="flex-1 px-4 py-3 border border-warning text-warning rounded-lg font-medium hover:bg-warning/10 transition-colors">
                  Halt Trading
                </button>
              )}
              {selectedPair.status === "halted" && (
                <button className="flex-1 px-4 py-3 bg-success text-success-foreground rounded-lg font-medium hover:bg-success/90 transition-colors">
                  Resume Trading
                </button>
              )}
              <button className="px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                View Order Book
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
