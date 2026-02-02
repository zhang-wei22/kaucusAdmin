import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Coins,
  Search,
  Filter,
  Plus,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockAssets = [
  {
    id: "AST001",
    name: "Dangote Cement",
    symbol: "DANGCEM",
    type: "Equity",
    sector: "Industrial",
    marketCap: "$12.5B",
    price: "$42.50",
    change: 2.34,
    status: "active",
    listedDate: "2015-03-15",
    tradingVolume: "$2.3M",
    issuer: "Dangote Industries",
  },
  {
    id: "AST002",
    name: "MTN Nigeria",
    symbol: "MTNN",
    type: "Equity",
    sector: "Telecommunications",
    marketCap: "$8.2B",
    price: "$185.00",
    change: -1.25,
    status: "active",
    listedDate: "2019-05-16",
    tradingVolume: "$5.1M",
    issuer: "MTN Group",
  },
  {
    id: "AST003",
    name: "Zenith Bank",
    symbol: "ZENITH",
    type: "Equity",
    sector: "Financial Services",
    marketCap: "$3.8B",
    price: "$28.75",
    change: 0.85,
    status: "active",
    listedDate: "2004-06-21",
    tradingVolume: "$1.8M",
    issuer: "Zenith Bank Plc",
  },
  {
    id: "AST004",
    name: "Safaricom",
    symbol: "SCOM",
    type: "Equity",
    sector: "Telecommunications",
    marketCap: "$6.2B",
    price: "$32.10",
    change: 1.12,
    status: "pending",
    listedDate: "2008-06-09",
    tradingVolume: "$890K",
    issuer: "Safaricom PLC",
  },
  {
    id: "AST005",
    name: "Nigerian Breweries",
    symbol: "NB",
    type: "Equity",
    sector: "Consumer Goods",
    marketCap: "$2.1B",
    price: "$56.25",
    change: -0.45,
    status: "active",
    listedDate: "1973-01-02",
    tradingVolume: "$650K",
    issuer: "Nigerian Breweries Plc",
  },
  {
    id: "AST006",
    name: "Access Bank",
    symbol: "ACCESS",
    type: "Equity",
    sector: "Financial Services",
    marketCap: "$2.9B",
    price: "$15.80",
    change: 3.21,
    status: "active",
    listedDate: "1998-11-18",
    tradingVolume: "$1.2M",
    issuer: "Access Holdings",
  },
  {
    id: "AST007",
    name: "FGN Bond 2030",
    symbol: "FGN2030",
    type: "Bond",
    sector: "Government",
    marketCap: "$5.0B",
    price: "$98.50",
    change: 0.15,
    status: "active",
    listedDate: "2020-01-15",
    tradingVolume: "$15M",
    issuer: "Federal Government",
  },
  {
    id: "AST008",
    name: "Seplat Energy",
    symbol: "SEPLAT",
    type: "Equity",
    sector: "Energy",
    marketCap: "$1.8B",
    price: "$1,250.00",
    change: -2.1,
    status: "suspended",
    listedDate: "2014-04-14",
    tradingVolume: "$0",
    issuer: "Seplat Energy Plc",
  },
];

export default function AssetRegistryPage() {
  const [selectedAsset, setSelectedAsset] = useState<
    (typeof mockAssets)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const filteredAssets = mockAssets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
      filterType === "all" ||
      asset.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesType;
  });

  const stats = {
    total: mockAssets.length,
    active: mockAssets.filter((a) => a.status === "active").length,
    pending: mockAssets.filter((a) => a.status === "pending").length,
    suspended: mockAssets.filter((a) => a.status === "suspended").length,
  };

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
          <span>/</span>
          <span className="text-foreground">Asset Registry</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Coins className="text-primary" />
              Asset Registry
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage all registered assets and securities
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Asset
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Assets</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.active}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-semibold text-warning mt-1">
              {stats.pending}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Suspended</p>
            <p className="text-2xl font-semibold text-destructive mt-1">
              {stats.suspended}
            </p>
          </CardContent>
        </Card>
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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2.5 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">All Types</option>
          <option value="equity">Equity</option>
          <option value="bond">Bond</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          More Filters
        </button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Assets</CardTitle>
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
                    Sector
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Price
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Change
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Market Cap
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
                {filteredAssets.map((asset) => (
                  <tr
                    key={asset.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedAsset(asset)}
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
                      {asset.sector}
                    </td>
                    <td className="py-4 px-4 text-sm font-medium text-foreground">
                      {asset.price}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`flex items-center gap-1 text-sm font-medium ${asset.change >= 0 ? "text-success" : "text-destructive"}`}
                      >
                        {asset.change >= 0 ? (
                          <TrendingUp size={14} />
                        ) : (
                          <TrendingDown size={14} />
                        )}
                        {asset.change >= 0 ? "+" : ""}
                        {asset.change}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {asset.marketCap}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          asset.status === "active"
                            ? "success"
                            : asset.status === "pending"
                              ? "warning"
                              : "destructive"
                        }
                        dot
                      >
                        {asset.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAsset(asset);
                        }}
                      >
                        <MoreHorizontal
                          size={16}
                          className="text-muted-foreground"
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Side Drawer */}
      <SideDrawer
        isOpen={!!selectedAsset}
        onClose={() => setSelectedAsset(null)}
        title="Asset Details"
        subtitle={selectedAsset?.symbol}
      >
        {selectedAsset && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Coins size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {selectedAsset.name}
                </h3>
                <p className="text-muted-foreground">
                  {selectedAsset.symbol} • {selectedAsset.type}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Eye size={16} /> View Chart
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <Edit size={16} /> Edit
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Current Price</p>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.price}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">24h Change</p>
                <p
                  className={`text-lg font-semibold ${selectedAsset.change >= 0 ? "text-success" : "text-destructive"}`}
                >
                  {selectedAsset.change >= 0 ? "+" : ""}
                  {selectedAsset.change}%
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Market Cap</p>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.marketCap}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">24h Volume</p>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.tradingVolume}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Asset Information</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Issuer</span>
                  <span className="font-medium text-foreground">
                    {selectedAsset.issuer}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Sector</span>
                  <span className="font-medium text-foreground">
                    {selectedAsset.sector}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Listed Date</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedAsset.listedDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Status</span>
                  <StatusBadge
                    variant={
                      selectedAsset.status === "active"
                        ? "success"
                        : selectedAsset.status === "pending"
                          ? "warning"
                          : "destructive"
                    }
                    dot
                  >
                    {selectedAsset.status}
                  </StatusBadge>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <button className="flex items-center gap-2 text-destructive hover:text-destructive/80 transition-colors text-sm">
                <Trash2 size={16} /> Suspend Asset
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
