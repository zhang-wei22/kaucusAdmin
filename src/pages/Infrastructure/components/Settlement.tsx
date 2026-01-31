import { useState } from "react";
import {
  RefreshCw,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Calendar,
  Filter,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface Settlement {
  id: string;
  tradeId: string;
  type: "T+0" | "T+1" | "T+2" | "T+3";
  buyer: string;
  seller: string;
  asset: string;
  quantity: string;
  amount: string;
  status: "pending" | "processing" | "completed" | "failed" | "disputed";
  tradeDate: string;
  settlementDate: string;
  completedAt?: string;
}

const settlements: Settlement[] = [
  {
    id: "SET001",
    tradeId: "TRD-2025-001",
    type: "T+2",
    buyer: "Meridian Capital",
    seller: "Atlas Securities",
    asset: "DANGCEM",
    quantity: "10,000",
    amount: "$125,000.00",
    status: "pending",
    tradeDate: "2025-01-29",
    settlementDate: "2025-01-31",
  },
  {
    id: "SET002",
    tradeId: "TRD-2025-002",
    type: "T+1",
    buyer: "Nile Trading",
    seller: "Sahara Investments",
    asset: "GTCO",
    quantity: "50,000",
    amount: "$89,500.00",
    status: "processing",
    tradeDate: "2025-01-30",
    settlementDate: "2025-01-31",
  },
  {
    id: "SET003",
    tradeId: "TRD-2025-003",
    type: "T+2",
    buyer: "Gold Coast Capital",
    seller: "Meridian Capital",
    asset: "ZENITH",
    quantity: "25,000",
    amount: "$67,250.00",
    status: "completed",
    tradeDate: "2025-01-27",
    settlementDate: "2025-01-29",
    completedAt: "2025-01-29 14:32:00",
  },
  {
    id: "SET004",
    tradeId: "TRD-2025-004",
    type: "T+0",
    buyer: "Atlas Securities",
    seller: "Nile Trading",
    asset: "MTN",
    quantity: "15,000",
    amount: "$45,000.00",
    status: "failed",
    tradeDate: "2025-01-28",
    settlementDate: "2025-01-28",
  },
  {
    id: "SET005",
    tradeId: "TRD-2025-005",
    type: "T+2",
    buyer: "Sahara Investments",
    seller: "Gold Coast Capital",
    asset: "AIRTEL",
    quantity: "30,000",
    amount: "$156,000.00",
    status: "disputed",
    tradeDate: "2025-01-26",
    settlementDate: "2025-01-28",
  },
];

const stats = [
  { label: "Pending", value: 23, color: "warning" },
  { label: "Processing", value: 8, color: "info" },
  { label: "Completed Today", value: 156, color: "success" },
  { label: "Failed", value: 2, color: "destructive" },
];

export default function Settlement() {
  const [selectedSettlement, setSelectedSettlement] =
    useState<Settlement | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={16} className="text-success" />;
      case "failed":
        return <XCircle size={16} className="text-destructive" />;
      case "disputed":
        return <AlertTriangle size={16} className="text-warning" />;
      case "processing":
        return <RefreshCw size={16} className="text-info animate-spin" />;
      default:
        return <Clock size={16} className="text-warning" />;
    }
  };

  const filteredSettlements =
    activeTab === "all"
      ? settlements
      : settlements.filter((s) => s.status === activeTab);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover-lift">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
                <div
                  className={`p-2 rounded-lg ${
                    stat.color === "success"
                      ? "bg-success/10"
                      : stat.color === "warning"
                        ? "bg-warning/10"
                        : stat.color === "destructive"
                          ? "bg-destructive/10"
                          : "bg-info/10"
                  }`}
                >
                  {stat.color === "success" ? (
                    <CheckCircle size={20} className="text-success" />
                  ) : stat.color === "destructive" ? (
                    <XCircle size={20} className="text-destructive" />
                  ) : stat.color === "warning" ? (
                    <Clock size={20} className="text-warning" />
                  ) : (
                    <RefreshCw size={20} className="text-info" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="processing">Processing</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="failed">Failed</TabsTrigger>
          </TabsList>
        </Tabs>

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

      {/* Settlements Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Settlement ID
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Trade
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Asset
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Parties
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Settlement Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSettlements.map((settlement) => (
                  <tr
                    key={settlement.id}
                    onClick={() => setSelectedSettlement(settlement)}
                    className="border-b border-border last:border-0 hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-foreground">
                      {settlement.id}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {settlement.tradeId}
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-foreground">
                        {settlement.asset}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">
                        ({settlement.quantity})
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm">
                      <div className="flex items-center gap-1">
                        <span className="text-muted-foreground">
                          {settlement.buyer}
                        </span>
                        <ArrowRight
                          size={12}
                          className="text-muted-foreground"
                        />
                        <span className="text-muted-foreground">
                          {settlement.seller}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      {settlement.amount}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
                        {settlement.type}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          settlement.status === "completed"
                            ? "success"
                            : settlement.status === "failed"
                              ? "destructive"
                              : settlement.status === "disputed"
                                ? "warning"
                                : settlement.status === "processing"
                                  ? "info"
                                  : "warning"
                        }
                        dot
                      >
                        {settlement.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {settlement.settlementDate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Settlement Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedSettlement}
        onClose={() => setSelectedSettlement(null)}
        title={`Settlement ${selectedSettlement?.id}`}
        subtitle={selectedSettlement?.tradeId}
        width="lg"
      >
        {selectedSettlement && (
          <div className="p-6 space-y-6">
            {/* Status */}
            <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
              {getStatusIcon(selectedSettlement.status)}
              <div>
                <p className="font-medium text-foreground capitalize">
                  {selectedSettlement.status}
                </p>
                <p className="text-sm text-muted-foreground">
                  {selectedSettlement.status === "completed"
                    ? `Completed at ${selectedSettlement.completedAt}`
                    : `Expected ${selectedSettlement.settlementDate}`}
                </p>
              </div>
            </div>

            {/* Trade Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Trade Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Asset</p>
                    <p className="font-medium text-foreground">
                      {selectedSettlement.asset}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Quantity</p>
                    <p className="font-medium text-foreground">
                      {selectedSettlement.quantity}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Amount</p>
                    <p className="font-medium text-foreground">
                      {selectedSettlement.amount}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Settlement Type
                    </p>
                    <p className="font-medium text-foreground">
                      {selectedSettlement.type}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Parties */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Parties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="flex-1 p-3 bg-success/5 border border-success/20 rounded-lg text-center">
                    <p className="text-xs text-muted-foreground mb-1">Buyer</p>
                    <p className="font-medium text-foreground">
                      {selectedSettlement.buyer}
                    </p>
                  </div>
                  <ArrowRight className="text-muted-foreground" />
                  <div className="flex-1 p-3 bg-warning/5 border border-warning/20 rounded-lg text-center">
                    <p className="text-xs text-muted-foreground mb-1">Seller</p>
                    <p className="font-medium text-foreground">
                      {selectedSettlement.seller}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-success" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Trade Executed
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {selectedSettlement.tradeDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        selectedSettlement.status === "completed"
                          ? "bg-success"
                          : "bg-muted"
                      }`}
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Settlement Due
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {selectedSettlement.settlementDate}
                      </p>
                    </div>
                  </div>
                  {selectedSettlement.completedAt && (
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-success" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Completed
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {selectedSettlement.completedAt}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            {selectedSettlement.status === "pending" && (
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Process Settlement
                </button>
                <button className="px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                  Cancel
                </button>
              </div>
            )}
            {selectedSettlement.status === "failed" && (
              <button className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Retry Settlement
              </button>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
