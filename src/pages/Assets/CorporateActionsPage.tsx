import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Search,
  Filter,
  Plus,
  Bell,
  CheckCircle,
  Clock,
  DollarSign,
  Percent,
  ArrowRightLeft,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockCorporateActions = [
  {
    id: "CA001",
    type: "Dividend",
    asset: "Dangote Cement",
    symbol: "DANGCEM",
    description: "Final Dividend FY2024",
    amount: "$0.85 per share",
    exDate: "2025-02-15",
    recordDate: "2025-02-17",
    paymentDate: "2025-03-01",
    status: "upcoming",
    affectedShares: 15000000,
    totalPayout: 12750000,
  },
  {
    id: "CA002",
    type: "Stock Split",
    asset: "MTN Nigeria",
    symbol: "MTNN",
    description: "2-for-1 Stock Split",
    amount: "2:1 ratio",
    exDate: "2025-01-20",
    recordDate: "2025-01-22",
    paymentDate: "2025-01-25",
    status: "completed",
    affectedShares: 8500000,
    totalPayout: 0,
  },
  {
    id: "CA003",
    type: "Rights Issue",
    asset: "Zenith Bank",
    symbol: "ZENITH",
    description: "Rights Issue 1:4",
    amount: "$15.00 per share",
    exDate: "2025-03-01",
    recordDate: "2025-03-03",
    paymentDate: "2025-03-20",
    status: "pending",
    affectedShares: 5000000,
    totalPayout: 75000000,
  },
  {
    id: "CA004",
    type: "Bonus Issue",
    asset: "Access Bank",
    symbol: "ACCESS",
    description: "Bonus Issue 1:10",
    amount: "1:10 ratio",
    exDate: "2025-02-28",
    recordDate: "2025-03-02",
    paymentDate: "2025-03-10",
    status: "announced",
    affectedShares: 12000000,
    totalPayout: 0,
  },
  {
    id: "CA005",
    type: "Merger",
    asset: "FinServe Digital",
    symbol: "FSDIGI",
    description: "Merger with PayTech Ltd",
    amount: "0.75 FSDIGI per PTECH",
    exDate: "2025-04-15",
    recordDate: "2025-04-17",
    paymentDate: "2025-05-01",
    status: "pending",
    affectedShares: 3500000,
    totalPayout: 0,
  },
];

const actionTypeIcons: Record<string, React.ReactNode> = {
  Dividend: <DollarSign size={16} />,
  "Stock Split": <ArrowRightLeft size={16} />,
  "Rights Issue": <Percent size={16} />,
  "Bonus Issue": <Percent size={16} />,
  Merger: <ArrowRightLeft size={16} />,
};

export default function CorporateActionsPage() {
  const [selectedAction, setSelectedAction] = useState<
    (typeof mockCorporateActions)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const stats = {
    total: mockCorporateActions.length,
    upcoming: mockCorporateActions.filter(
      (a) => a.status === "upcoming" || a.status === "announced",
    ).length,
    pending: mockCorporateActions.filter((a) => a.status === "pending").length,
    completed: mockCorporateActions.filter((a) => a.status === "completed")
      .length,
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "completed":
        return "success";
      case "upcoming":
        return "primary";
      case "announced":
        return "primary";
      case "pending":
        return "warning";
      case "cancelled":
        return "destructive";
      default:
        return "muted";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Dividend":
        return "bg-success/10 text-success";
      case "Stock Split":
        return "bg-primary/10 text-primary";
      case "Rights Issue":
        return "bg-warning/10 text-warning";
      case "Bonus Issue":
        return "bg-primary/10 text-primary";
      case "Merger":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-muted text-muted-foreground";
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
          <span className="text-foreground">Corporate Actions</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Calendar className="text-primary" />
              Corporate Actions
            </h1>
            <p className="text-muted-foreground mt-1">
              Track dividends, splits, rights issues, and other corporate events
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Action
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Actions</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Upcoming</p>
            <p className="text-2xl font-semibold text-primary mt-1">
              {stats.upcoming}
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
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.completed}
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
            placeholder="Search corporate actions..."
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
          <option value="dividend">Dividend</option>
          <option value="stock_split">Stock Split</option>
          <option value="rights_issue">Rights Issue</option>
          <option value="bonus_issue">Bonus Issue</option>
          <option value="merger">Merger</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          More Filters
        </button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Corporate Actions Calendar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Asset
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Amount
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Ex-Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Payment Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockCorporateActions.map((action) => (
                  <tr
                    key={action.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedAction(action)}
                  >
                    <td className="py-4 px-4">
                      <div
                        className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium ${getTypeColor(action.type)}`}
                      >
                        {actionTypeIcons[action.type]}
                        {action.type}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {action.asset}
                        </p>
                        <p className="text-xs text-muted-foreground font-mono">
                          {action.symbol}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {action.description}
                    </td>
                    <td className="py-4 px-4 text-sm font-medium text-foreground">
                      {action.amount}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(action.exDate).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(action.paymentDate).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge variant={getStatusVariant(action.status)}>
                        {action.status}
                      </StatusBadge>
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
        isOpen={!!selectedAction}
        onClose={() => setSelectedAction(null)}
        title="Corporate Action Details"
        subtitle={selectedAction?.type}
      >
        {selectedAction && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTypeColor(selectedAction.type)}`}
              >
                {actionTypeIcons[selectedAction.type]}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {selectedAction.asset}
                </h3>
                <p className="text-muted-foreground">
                  {selectedAction.description}
                </p>
              </div>
            </div>

            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-sm text-muted-foreground">Action Amount</p>
              <p className="text-2xl font-bold text-primary">
                {selectedAction.amount}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Timeline</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-warning/10">
                    <Bell size={16} className="text-warning" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      Ex-Date
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(selectedAction.exDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Clock size={16} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      Record Date
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(selectedAction.recordDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-success/10">
                    <CheckCircle size={16} className="text-success" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      Payment Date
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(
                        selectedAction.paymentDate,
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Symbol</span>
                  <span className="font-mono text-foreground">
                    {selectedAction.symbol}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Affected Shares</span>
                  <span className="font-medium text-foreground">
                    {selectedAction.affectedShares.toLocaleString()}
                  </span>
                </div>
                {selectedAction.totalPayout > 0 && (
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Total Payout</span>
                    <span className="font-medium text-foreground">
                      ${selectedAction.totalPayout.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Status</span>
                  <StatusBadge
                    variant={getStatusVariant(selectedAction.status)}
                  >
                    {selectedAction.status}
                  </StatusBadge>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Bell size={16} /> Send Notification
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <FileText size={16} /> View Report
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
