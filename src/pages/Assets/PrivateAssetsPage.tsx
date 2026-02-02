import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Lock,
  Search,
  Filter,
  Plus,
  Building2,
  Users,
  DollarSign,
  Calendar,
  Eye,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockPrivateAssets = [
  {
    id: "PA001",
    name: "TechVentures Fund I",
    type: "Private Equity",
    sponsor: "TechVentures Capital",
    aum: 250000000,
    investors: 45,
    minInvestment: 100000,
    status: "open",
    vintage: 2024,
    targetReturn: "18-22%",
    lockupPeriod: "5 years",
    distributions: "Quarterly",
    sector: "Technology",
  },
  {
    id: "PA002",
    name: "Africa Real Estate Trust",
    type: "Real Estate",
    sponsor: "Continental Properties",
    aum: 180000000,
    investors: 120,
    minInvestment: 50000,
    status: "open",
    vintage: 2023,
    targetReturn: "12-15%",
    lockupPeriod: "7 years",
    distributions: "Semi-Annual",
    sector: "Real Estate",
  },
  {
    id: "PA003",
    name: "Renewable Energy LP",
    type: "Infrastructure",
    sponsor: "GreenPower Investments",
    aum: 320000000,
    investors: 68,
    minInvestment: 250000,
    status: "closed",
    vintage: 2022,
    targetReturn: "14-16%",
    lockupPeriod: "10 years",
    distributions: "Annual",
    sector: "Energy",
  },
  {
    id: "PA004",
    name: "Healthcare Growth Fund",
    type: "Venture Capital",
    sponsor: "MedTech Partners",
    aum: 75000000,
    investors: 32,
    minInvestment: 150000,
    status: "fundraising",
    vintage: 2025,
    targetReturn: "25-30%",
    lockupPeriod: "8 years",
    distributions: "Upon Exit",
    sector: "Healthcare",
  },
];

export default function PrivateAssetsPage() {
  const [selectedAsset, setSelectedAsset] = useState<
    (typeof mockPrivateAssets)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");

  const stats = {
    total: mockPrivateAssets.length,
    totalAUM: mockPrivateAssets.reduce((sum, a) => sum + a.aum, 0),
    totalInvestors: mockPrivateAssets.reduce((sum, a) => sum + a.investors, 0),
    openFunds: mockPrivateAssets.filter(
      (a) => a.status === "open" || a.status === "fundraising",
    ).length,
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "open":
        return "success";
      case "fundraising":
        return "primary";
      case "closed":
        return "muted";
      case "liquidating":
        return "warning";
      default:
        return "muted";
    }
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
          <span className="text-foreground">Private Assets</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Lock className="text-primary" />
              Private Assets
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage private placements and alternative investments
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Private Asset
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Funds</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total AUM</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              ${(stats.totalAUM / 1000000).toFixed(0)}M
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Investors</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.totalInvestors}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Open Funds</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.openFunds}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search private assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockPrivateAssets.map((asset) => (
          <Card
            key={asset.id}
            className="hover-lift cursor-pointer"
            onClick={() => setSelectedAsset(asset)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Lock size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {asset.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {asset.type} • {asset.sponsor}
                    </p>
                  </div>
                </div>
                <StatusBadge variant={getStatusVariant(asset.status)}>
                  {asset.status}
                </StatusBadge>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">AUM</p>
                  <p className="text-sm font-semibold text-foreground">
                    ${(asset.aum / 1000000).toFixed(0)}M
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Investors</p>
                  <p className="text-sm font-semibold text-foreground">
                    {asset.investors}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Target Return</p>
                  <p className="text-sm font-semibold text-foreground">
                    {asset.targetReturn}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Side Drawer */}
      <SideDrawer
        isOpen={!!selectedAsset}
        onClose={() => setSelectedAsset(null)}
        title="Private Asset Details"
        subtitle={selectedAsset?.type}
      >
        {selectedAsset && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Lock size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {selectedAsset.name}
                </h3>
                <p className="text-muted-foreground">{selectedAsset.sponsor}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <DollarSign size={14} />
                  <span className="text-sm">AUM</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  ${(selectedAsset.aum / 1000000).toFixed(0)}M
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Users size={14} />
                  <span className="text-sm">Investors</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.investors}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Calendar size={14} />
                  <span className="text-sm">Vintage</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.vintage}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Building2 size={14} />
                  <span className="text-sm">Sector</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {selectedAsset.sector}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Fund Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium text-foreground">
                    {selectedAsset.type}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Target Return</span>
                  <span className="font-medium text-foreground">
                    {selectedAsset.targetReturn}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Min Investment</span>
                  <span className="font-medium text-foreground">
                    ${selectedAsset.minInvestment.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Lock-up Period</span>
                  <span className="font-medium text-foreground">
                    {selectedAsset.lockupPeriod}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Distributions</span>
                  <span className="font-medium text-foreground">
                    {selectedAsset.distributions}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Status</span>
                  <StatusBadge variant={getStatusVariant(selectedAsset.status)}>
                    {selectedAsset.status}
                  </StatusBadge>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Eye size={16} /> View Investors
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <FileText size={16} /> Documents
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
