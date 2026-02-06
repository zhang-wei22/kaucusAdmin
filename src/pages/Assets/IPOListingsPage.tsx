import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Filter,
  Plus,
  Calendar,
  DollarSign,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockIPOs = [
  {
    id: "IPO001",
    company: "TechStart Africa",
    sector: "Technology",
    issuer: "Atlas Issuing House",
    targetRaise: 50000000,
    raisedAmount: 32500000,
    priceRange: "$12.00 - $15.00",
    lotSize: 100,
    minSubscription: "$1,200",
    status: "ongoing",
    openDate: "2025-01-15",
    closeDate: "2025-02-28",
    listingDate: "2025-03-15",
    subscribers: 1250,
    oversubscription: 1.8,
    documents: ["Prospectus", "Financial Statements", "Board Resolution"],
  },
  {
    id: "IPO002",
    company: "GreenEnergy Holdings",
    sector: "Energy",
    issuer: "Meridian Capital",
    targetRaise: 120000000,
    raisedAmount: 0,
    priceRange: "$8.50 - $10.00",
    lotSize: 200,
    minSubscription: "$1,700",
    status: "pending",
    openDate: "2025-02-15",
    closeDate: "2025-03-31",
    listingDate: "2025-04-15",
    subscribers: 0,
    oversubscription: 0,
    documents: [
      "Prospectus",
      "Environmental Impact Assessment",
      "Financial Statements",
    ],
  },
  {
    id: "IPO003",
    company: "FinServe Digital Bank",
    sector: "Financial Services",
    issuer: "Atlas Issuing House",
    targetRaise: 75000000,
    raisedAmount: 75000000,
    priceRange: "$5.00",
    lotSize: 500,
    minSubscription: "$2,500",
    status: "completed",
    openDate: "2024-11-01",
    closeDate: "2024-12-15",
    listingDate: "2025-01-10",
    subscribers: 4520,
    oversubscription: 3.2,
    documents: ["Prospectus", "Banking License", "Financial Statements"],
  },
  {
    id: "IPO004",
    company: "AgriTech Solutions",
    sector: "Agriculture",
    issuer: "First Capital",
    targetRaise: 35000000,
    raisedAmount: 0,
    priceRange: "$3.00 - $4.00",
    lotSize: 300,
    minSubscription: "$900",
    status: "under_review",
    openDate: "2025-03-01",
    closeDate: "2025-04-15",
    listingDate: "2025-05-01",
    subscribers: 0,
    oversubscription: 0,
    documents: ["Draft Prospectus", "Financial Statements"],
  },
];

export default function IPOListingsPage() {
  const [selectedIPO, setSelectedIPO] = useState<(typeof mockIPOs)[0] | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");

  const stats = {
    total: mockIPOs.length,
    ongoing: mockIPOs.filter((i) => i.status === "ongoing").length,
    pending: mockIPOs.filter(
      (i) => i.status === "pending" || i.status === "under_review",
    ).length,
    completed: mockIPOs.filter((i) => i.status === "completed").length,
    totalRaised: mockIPOs.reduce((sum, i) => sum + i.raisedAmount, 0),
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "ongoing":
        return "primary";
      case "completed":
        return "success";
      case "pending":
        return "warning";
      case "under_review":
        return "warning";
      case "cancelled":
        return "destructive";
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
          <span className="text-foreground">IPO Listings</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <FileText className="text-primary" />
              IPO Listings
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage initial public offering listings
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            New IPO
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total IPOs</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Ongoing</p>
            <p className="text-2xl font-semibold text-primary mt-1">
              {stats.ongoing}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Pending/Review</p>
            <p className="text-2xl font-semibold text-warning mt-1">
              {stats.pending}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.completed}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Raised</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              ${(stats.totalRaised / 1000000).toFixed(1)}M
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
            placeholder="Search IPOs..."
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

      {/* IPO Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockIPOs.map((ipo) => (
          <Card
            key={ipo.id}
            className="hover-lift cursor-pointer"
            onClick={() => setSelectedIPO(ipo)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">
                    {ipo.company}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {ipo.sector} • {ipo.issuer}
                  </p>
                </div>
                <StatusBadge variant={getStatusVariant(ipo.status)}>
                  {ipo.status.replace("_", " ")}
                </StatusBadge>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-foreground">
                      ${(ipo.raisedAmount / 1000000).toFixed(1)}M / $
                      {(ipo.targetRaise / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min((ipo.raisedAmount / ipo.targetRaise) * 100, 100)}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {((ipo.raisedAmount / ipo.targetRaise) * 100).toFixed(1)}%
                    funded
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Price Range</p>
                    <p className="text-sm font-medium text-foreground">
                      {ipo.priceRange}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Subscribers</p>
                    <p className="text-sm font-medium text-foreground">
                      {ipo.subscribers.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Close Date</p>
                    <p className="text-sm font-medium text-foreground">
                      {new Date(ipo.closeDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Side Drawer */}
      <SideDrawer
        isOpen={!!selectedIPO}
        onClose={() => setSelectedIPO(null)}
        title="IPO Details"
        subtitle={selectedIPO?.company}
      >
        {selectedIPO && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {selectedIPO.company}
                </h3>
                <p className="text-muted-foreground">{selectedIPO.sector}</p>
              </div>
              <StatusBadge
                variant={getStatusVariant(selectedIPO.status)}
                className="text-sm"
              >
                {selectedIPO.status.replace("_", " ")}
              </StatusBadge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <DollarSign size={14} />
                  <span className="text-sm">Target Raise</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  ${(selectedIPO.targetRaise / 1000000).toFixed(1)}M
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <TrendingUp size={14} />
                  <span className="text-sm">Amount Raised</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  ${(selectedIPO.raisedAmount / 1000000).toFixed(1)}M
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Users size={14} />
                  <span className="text-sm">Subscribers</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {selectedIPO.subscribers.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <TrendingUp size={14} />
                  <span className="text-sm">Oversubscription</span>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {selectedIPO.oversubscription}x
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Offering Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Issuer</span>
                  <span className="font-medium text-foreground">
                    {selectedIPO.issuer}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Price Range</span>
                  <span className="font-medium text-foreground">
                    {selectedIPO.priceRange}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Lot Size</span>
                  <span className="font-medium text-foreground">
                    {selectedIPO.lotSize} shares
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">
                    Min Subscription
                  </span>
                  <span className="font-medium text-foreground">
                    {selectedIPO.minSubscription}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Timeline</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-success/10">
                    <Calendar size={16} className="text-success" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Open Date
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(selectedIPO.openDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-warning/10">
                    <Clock size={16} className="text-warning" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Close Date
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(selectedIPO.closeDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <CheckCircle size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Listing Date
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(selectedIPO.listingDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Documents</h4>
              <div className="space-y-2">
                {selectedIPO.documents.map((doc, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center gap-2">
                      <FileText size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">{doc}</span>
                    </div>
                    <button className="text-xs text-primary hover:underline">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <CheckCircle size={16} /> Approve
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-destructive text-destructive rounded-lg text-sm font-medium hover:bg-destructive/10 transition-colors">
                <XCircle size={16} /> Reject
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
