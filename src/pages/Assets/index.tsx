import { Link } from "react-router-dom";
import { Coins, Search, Filter, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";

// Mock asset data
const mockAssets = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    type: "Cryptocurrency",
    status: "active",
    marketCap: "$1.2T",
  },
  {
    id: 2,
    name: "Ethereum",
    symbol: "ETH",
    type: "Cryptocurrency",
    status: "active",
    marketCap: "$450B",
  },
  {
    id: 3,
    name: "Dangote Cement",
    symbol: "DANGCEM",
    type: "Equity",
    status: "active",
    marketCap: "$12B",
  },
  {
    id: 4,
    name: "MTN Nigeria",
    symbol: "MTNN",
    type: "Equity",
    status: "active",
    marketCap: "$8.5B",
  },
  {
    id: 5,
    name: "Safaricom",
    symbol: "SCOM",
    type: "Equity",
    status: "pending",
    marketCap: "$6.2B",
  },
];

const mockIPOs = [
  {
    id: 1,
    company: "TechStart Africa",
    sector: "Technology",
    targetRaise: "$50M",
    status: "under_review",
  },
  {
    id: 2,
    company: "GreenEnergy Ltd",
    sector: "Energy",
    targetRaise: "$120M",
    status: "approved",
  },
];

export default function AssetsPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Assets & Listings</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Coins className="text-primary" />
              Assets & Listings
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage asset registry, IPO listings, and corporate actions
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Asset
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          "Asset Registry",
          "IPO Listings",
          "Private Assets",
          "Corporate Actions",
        ].map((tab) => (
          <button
            key={tab}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search assets..."
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Asset Registry */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Asset Registry</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Asset
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Symbol
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Type
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Market Cap
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mockAssets.map((asset) => (
                    <tr
                      key={asset.id}
                      className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-4 px-4 font-medium text-foreground">
                        {asset.name}
                      </td>
                      <td className="py-4 px-4 text-sm font-mono text-muted-foreground">
                        {asset.symbol}
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        {asset.type}
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        {asset.marketCap}
                      </td>
                      <td className="py-4 px-4">
                        <StatusBadge
                          variant={
                            asset.status === "active" ? "success" : "warning"
                          }
                          dot
                        >
                          {asset.status}
                        </StatusBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* IPO Listings */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming IPOs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockIPOs.map((ipo) => (
                <div
                  key={ipo.id}
                  className="p-4 bg-muted/50 rounded-lg space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <p className="font-medium text-foreground">{ipo.company}</p>
                    <StatusBadge
                      variant={
                        ipo.status === "approved" ? "success" : "warning"
                      }
                    >
                      {ipo.status.replace("_", " ")}
                    </StatusBadge>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{ipo.sector}</span>
                    <span>{ipo.targetRaise}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
