import { useState } from "react";
import {
  RefreshCw,
  CheckCircle,
  Clock,
  AlertTriangle,
  Calendar,
  Download,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface FinancialSettlement {
  id: string;
  type: "broker_payout" | "issuer_payment" | "fee_collection" | "dividend";
  from: string;
  to: string;
  amount: string;
  currency: string;
  status: "completed" | "pending" | "processing" | "failed";
  initiatedDate: string;
  completedDate?: string;
  reference: string;
  description: string;
}

const settlements: FinancialSettlement[] = [
  {
    id: "FS001",
    type: "broker_payout",
    from: "Platform Treasury",
    to: "Meridian Capital",
    amount: "$45,250.00",
    currency: "USD",
    status: "completed",
    initiatedDate: "2025-01-29",
    completedDate: "2025-01-30",
    reference: "PAY-2025-001",
    description: "January 2025 trading fee payout",
  },
  {
    id: "FS002",
    type: "fee_collection",
    from: "Atlas Securities",
    to: "Platform Treasury",
    amount: "$12,800.00",
    currency: "USD",
    status: "completed",
    initiatedDate: "2025-01-28",
    completedDate: "2025-01-28",
    reference: "FEE-2025-042",
    description: "Q1 subscription fee collection",
  },
  {
    id: "FS003",
    type: "issuer_payment",
    from: "Nile Issuing House",
    to: "Platform Treasury",
    amount: "$75,000.00",
    currency: "USD",
    status: "pending",
    initiatedDate: "2025-01-31",
    reference: "IPO-2025-003",
    description: "IPO listing fee payment",
  },
  {
    id: "FS004",
    type: "dividend",
    from: "Corporate Actions Pool",
    to: "Multiple Recipients",
    amount: "$234,500.00",
    currency: "USD",
    status: "processing",
    initiatedDate: "2025-01-30",
    reference: "DIV-2025-015",
    description: "Quarterly dividend distribution",
  },
  {
    id: "FS005",
    type: "broker_payout",
    from: "Platform Treasury",
    to: "Gold Coast Trading",
    amount: "$28,750.00",
    currency: "USD",
    status: "failed",
    initiatedDate: "2025-01-29",
    reference: "PAY-2025-002",
    description: "January 2025 trading fee payout - Bank details invalid",
  },
];

const stats = [
  { label: "Completed", value: 156, color: "success" },
  { label: "Processing", value: 12, color: "info" },
  { label: "Pending", value: 8, color: "warning" },
  { label: "Failed", value: 2, color: "destructive" },
];

export default function Settlements() {
  const [selectedSettlement, setSelectedSettlement] =
    useState<FinancialSettlement | null>(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      broker_payout: "Broker Payout",
      issuer_payment: "Issuer Payment",
      fee_collection: "Fee Collection",
      dividend: "Dividend Distribution",
    };
    return labels[type] || type;
  };

  const filteredSettlements =
    activeFilter === "all"
      ? settlements
      : settlements.filter((s) => s.status === activeFilter);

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
                      : stat.color === "info"
                        ? "bg-info/10"
                        : stat.color === "warning"
                          ? "bg-warning/10"
                          : "bg-destructive/10"
                  }`}
                >
                  {stat.color === "success" ? (
                    <CheckCircle size={20} className="text-success" />
                  ) : stat.color === "info" ? (
                    <RefreshCw size={20} className="text-info" />
                  ) : stat.color === "warning" ? (
                    <Clock size={20} className="text-warning" />
                  ) : (
                    <AlertTriangle size={20} className="text-destructive" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <Tabs
          defaultValue="all"
          value={activeFilter}
          onValueChange={setActiveFilter}
        >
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
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Settlements List */}
      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {filteredSettlements.map((settlement) => (
              <div
                key={settlement.id}
                onClick={() => setSelectedSettlement(settlement)}
                className="p-4 hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2 rounded-lg ${
                        settlement.status === "completed"
                          ? "bg-success/10"
                          : settlement.status === "failed"
                            ? "bg-destructive/10"
                            : settlement.status === "processing"
                              ? "bg-info/10"
                              : "bg-warning/10"
                      }`}
                    >
                      {settlement.status === "completed" ? (
                        <CheckCircle size={20} className="text-success" />
                      ) : settlement.status === "failed" ? (
                        <AlertTriangle size={20} className="text-destructive" />
                      ) : settlement.status === "processing" ? (
                        <RefreshCw
                          size={20}
                          className="text-info animate-spin"
                        />
                      ) : (
                        <Clock size={20} className="text-warning" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-foreground">
                          {settlement.from}
                        </span>
                        <ArrowRight
                          size={14}
                          className="text-muted-foreground"
                        />
                        <span className="font-medium text-foreground">
                          {settlement.to}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {settlement.description}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="px-2 py-0.5 bg-muted rounded text-xs font-medium">
                          {getTypeLabel(settlement.type)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {settlement.reference}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">
                      {settlement.amount}
                    </p>
                    <StatusBadge
                      variant={
                        settlement.status === "completed"
                          ? "success"
                          : settlement.status === "failed"
                            ? "destructive"
                            : settlement.status === "processing"
                              ? "info"
                              : "warning"
                      }
                      className="mt-1"
                    >
                      {settlement.status}
                    </StatusBadge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Settlement Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedSettlement}
        onClose={() => setSelectedSettlement(null)}
        title={getTypeLabel(selectedSettlement?.type || "")}
        subtitle={selectedSettlement?.reference}
        width="lg"
      >
        {selectedSettlement && (
          <div className="p-6 space-y-6">
            {/* Amount */}
            <Card className="bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Amount</p>
                    <p className="text-3xl font-bold text-foreground">
                      {selectedSettlement.amount}
                    </p>
                  </div>
                  <StatusBadge
                    variant={
                      selectedSettlement.status === "completed"
                        ? "success"
                        : selectedSettlement.status === "failed"
                          ? "destructive"
                          : selectedSettlement.status === "processing"
                            ? "info"
                            : "warning"
                    }
                    dot
                  >
                    {selectedSettlement.status}
                  </StatusBadge>
                </div>
              </CardContent>
            </Card>

            {/* Flow */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Settlement Flow</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="flex-1 p-3 bg-muted/50 rounded-lg text-center">
                    <p className="text-xs text-muted-foreground mb-1">From</p>
                    <p className="font-medium text-foreground">
                      {selectedSettlement.from}
                    </p>
                  </div>
                  <ArrowRight className="text-muted-foreground" />
                  <div className="flex-1 p-3 bg-primary/5 rounded-lg text-center">
                    <p className="text-xs text-muted-foreground mb-1">To</p>
                    <p className="font-medium text-foreground">
                      {selectedSettlement.to}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Type</p>
                <p className="font-medium text-foreground">
                  {getTypeLabel(selectedSettlement.type)}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Currency</p>
                <p className="font-medium text-foreground">
                  {selectedSettlement.currency}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Initiated</p>
                <p className="font-medium text-foreground">
                  {selectedSettlement.initiatedDate}
                </p>
              </div>
              {selectedSettlement.completedDate && (
                <div className="p-4 bg-muted/50 rounded-xl">
                  <p className="text-xs text-muted-foreground">Completed</p>
                  <p className="font-medium text-foreground">
                    {selectedSettlement.completedDate}
                  </p>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="p-4 bg-muted/50 rounded-xl">
              <p className="text-xs text-muted-foreground mb-1">Description</p>
              <p className="text-sm text-foreground">
                {selectedSettlement.description}
              </p>
            </div>

            {/* Actions */}
            {selectedSettlement.status === "failed" && (
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Retry Settlement
                </button>
                <button className="px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                  Cancel
                </button>
              </div>
            )}
            {selectedSettlement.status === "pending" && (
              <button className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Process Now
              </button>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
