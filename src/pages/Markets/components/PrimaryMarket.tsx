import { useState } from "react";
import {
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  Calendar,
  Filter,
  Eye,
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

interface MarketListing {
  id: string;
  name: string;
  symbol: string;
  issuer: string;
  type: "equity" | "bond" | "reit" | "etf";
  status: "active" | "suspended" | "delisted";
  listingDate: string;
  marketCap: string;
  price: string;
  change24h: number;
  volume24h: string;
  participants: number;
}

const primaryListings: MarketListing[] = [
  {
    id: "PM001",
    name: "Dangote Cement Plc",
    symbol: "DANGCEM",
    issuer: "Dangote Group",
    type: "equity",
    status: "active",
    listingDate: "2020-03-15",
    marketCap: "$4.2B",
    price: "$12.45",
    change24h: 2.34,
    volume24h: "$12.5M",
    participants: 15420,
  },
  {
    id: "PM002",
    name: "MTN Nigeria",
    symbol: "MTNN",
    issuer: "MTN Group",
    type: "equity",
    status: "active",
    listingDate: "2019-05-16",
    marketCap: "$8.1B",
    price: "$45.80",
    change24h: -1.25,
    volume24h: "$28.3M",
    participants: 23156,
  },
  {
    id: "PM003",
    name: "Zenith Bank Plc",
    symbol: "ZENITH",
    issuer: "Zenith Bank",
    type: "equity",
    status: "active",
    listingDate: "2018-11-20",
    marketCap: "$2.8B",
    price: "$8.90",
    change24h: 0.85,
    volume24h: "$8.7M",
    participants: 18234,
  },
  {
    id: "PM004",
    name: "FGN Savings Bond",
    symbol: "FGNSB2025",
    issuer: "Federal Government",
    type: "bond",
    status: "active",
    listingDate: "2024-01-10",
    marketCap: "$500M",
    price: "$100.25",
    change24h: 0.05,
    volume24h: "$2.1M",
    participants: 8542,
  },
  {
    id: "PM005",
    name: "UPDC REIT",
    symbol: "UPDCREIT",
    issuer: "UPDC Plc",
    type: "reit",
    status: "suspended",
    listingDate: "2021-06-30",
    marketCap: "$120M",
    price: "$4.50",
    change24h: 0,
    volume24h: "$0",
    participants: 3421,
  },
];

const volumeData = [
  { date: "Jan 25", volume: 45 },
  { date: "Jan 26", volume: 52 },
  { date: "Jan 27", volume: 48 },
  { date: "Jan 28", volume: 61 },
  { date: "Jan 29", volume: 55 },
  { date: "Jan 30", volume: 72 },
  { date: "Jan 31", volume: 68 },
];

export default function PrimaryMarket() {
  const [selectedListing, setSelectedListing] = useState<MarketListing | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");

  const totalMarketCap = 15.7; // Billions
  const totalVolume = 51.6; // Millions

  const filteredListings = primaryListings.filter(
    (listing) =>
      listing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      equity: "Equity",
      bond: "Bond",
      reit: "REIT",
      etf: "ETF",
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
                <Activity size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {primaryListings.length}
                </p>
                <p className="text-sm text-muted-foreground">Listed Assets</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <DollarSign size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${totalMarketCap}B
                </p>
                <p className="text-sm text-muted-foreground">
                  Total Market Cap
                </p>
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
                  ${totalVolume}M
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
                <Users size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">68.8K</p>
                <p className="text-sm text-muted-foreground">
                  Total Participants
                </p>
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
            Trading Volume (in millions)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData}>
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
                  tickFormatter={(v) => `$${v}M`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [`$${value}M`, "Volume"]}
                />
                <Area
                  type="monotone"
                  dataKey="volume"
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
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search by name or symbol..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Calendar size={16} />
          Date Range
        </button>
      </div>

      {/* Listings Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Asset
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Price
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    24h Change
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Market Cap
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Volume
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
                {filteredListings.map((listing) => (
                  <tr
                    key={listing.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {listing.symbol}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {listing.name}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
                        {getTypeLabel(listing.type)}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      {listing.price}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`font-medium ${
                          listing.change24h > 0
                            ? "text-success"
                            : listing.change24h < 0
                              ? "text-destructive"
                              : "text-muted-foreground"
                        }`}
                      >
                        {listing.change24h > 0 ? "+" : ""}
                        {listing.change24h}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {listing.marketCap}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {listing.volume24h}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          listing.status === "active"
                            ? "success"
                            : listing.status === "suspended"
                              ? "warning"
                              : "destructive"
                        }
                        dot
                      >
                        {listing.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => setSelectedListing(listing)}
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

      {/* Listing Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedListing}
        onClose={() => setSelectedListing(null)}
        title={selectedListing?.name}
        subtitle={selectedListing?.symbol}
        width="lg"
      >
        {selectedListing && (
          <div className="p-0 space-y-6">
            {/* Price */}
            <Card className="bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Current Price
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      {selectedListing.price}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-lg font-semibold ${
                        selectedListing.change24h > 0
                          ? "text-success"
                          : selectedListing.change24h < 0
                            ? "text-destructive"
                            : "text-muted-foreground"
                      }`}
                    >
                      {selectedListing.change24h > 0 ? "+" : ""}
                      {selectedListing.change24h}%
                    </span>
                    <p className="text-sm text-muted-foreground">24h Change</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Market Cap</p>
                <p className="font-semibold text-foreground">
                  {selectedListing.marketCap}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h Volume</p>
                <p className="font-semibold text-foreground">
                  {selectedListing.volume24h}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Type</p>
                <p className="font-semibold text-foreground">
                  {getTypeLabel(selectedListing.type)}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Participants</p>
                <p className="font-semibold text-foreground">
                  {selectedListing.participants.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Issuer</p>
                <p className="font-semibold text-foreground">
                  {selectedListing.issuer}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Listing Date</p>
                <p className="font-semibold text-foreground">
                  {selectedListing.listingDate}
                </p>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center justify-between p-4 border border-border rounded-xl">
              <span className="text-sm font-medium text-foreground">
                Trading Status
              </span>
              <StatusBadge
                variant={
                  selectedListing.status === "active"
                    ? "success"
                    : selectedListing.status === "suspended"
                      ? "warning"
                      : "destructive"
                }
                dot
              >
                {selectedListing.status}
              </StatusBadge>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              {selectedListing.status === "active" && (
                <button className="flex-1 px-4 py-3 border border-warning text-warning rounded-lg font-medium hover:bg-warning/10 transition-colors">
                  Suspend Trading
                </button>
              )}
              {selectedListing.status === "suspended" && (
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
