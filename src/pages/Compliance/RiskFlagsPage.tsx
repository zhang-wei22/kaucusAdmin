import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  MessageSquare,
  Building2,
  Shield,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockRiskFlags = [
  {
    id: "RF001",
    type: "Compliance Violation",
    entity: "Meridian Capital Partners",
    entityType: "Broker",
    severity: "critical",
    description: "Failed to submit quarterly compliance report",
    raisedBy: "System",
    raisedAt: "2025-01-28",
    status: "open",
    assignedTo: "Sarah Compliance",
    deadline: "2025-02-05",
    notes: ["Initial notification sent", "Escalated to management"],
  },
  {
    id: "RF002",
    type: "Capital Deficiency",
    entity: "Sahara Securities Ltd",
    entityType: "Broker",
    severity: "high",
    description: "Capital reserves below minimum threshold",
    raisedBy: "Finance Team",
    raisedAt: "2025-01-25",
    status: "in_progress",
    assignedTo: "John Finance",
    deadline: "2025-02-15",
    notes: ["Entity notified", "Remediation plan requested"],
  },
  {
    id: "RF003",
    type: "Suspicious Activity",
    entity: "Gold Coast Trading",
    entityType: "Dealer",
    severity: "high",
    description: "Unusual trading pattern detected",
    raisedBy: "AML System",
    raisedAt: "2025-01-20",
    status: "investigating",
    assignedTo: "AML Team",
    deadline: "2025-02-01",
    notes: ["Transaction review initiated"],
  },
  {
    id: "RF004",
    type: "Document Expiry",
    entity: "Atlas Issuing House",
    entityType: "Issuing House",
    severity: "medium",
    description: "Professional indemnity insurance expires in 15 days",
    raisedBy: "System",
    raisedAt: "2025-01-22",
    status: "open",
    assignedTo: "Compliance Team",
    deadline: "2025-02-10",
    notes: [],
  },
  {
    id: "RF005",
    type: "KYC Review",
    entity: "Nile Market Makers",
    entityType: "Market Maker",
    severity: "low",
    description: "Annual KYC refresh due",
    raisedBy: "System",
    raisedAt: "2025-01-15",
    status: "resolved",
    assignedTo: "KYC Team",
    deadline: "2025-01-30",
    notes: ["KYC documents received", "Verification completed"],
  },
];

export default function RiskFlagsPage() {
  const [selectedFlag, setSelectedFlag] = useState<
    (typeof mockRiskFlags)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const stats = {
    total: mockRiskFlags.length,
    critical: mockRiskFlags.filter((f) => f.severity === "critical").length,
    open: mockRiskFlags.filter(
      (f) =>
        f.status === "open" ||
        f.status === "in_progress" ||
        f.status === "investigating",
    ).length,
    resolved: mockRiskFlags.filter((f) => f.status === "resolved").length,
  };

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case "critical":
        return "destructive";
      case "high":
        return "warning";
      case "medium":
        return "primary";
      case "low":
        return "muted";
      default:
        return "muted";
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "resolved":
        return "success";
      case "open":
        return "destructive";
      case "in_progress":
        return "warning";
      case "investigating":
        return "primary";
      default:
        return "muted";
    }
  };

  const filteredFlags = mockRiskFlags.filter((flag) => {
    const matchesSearch =
      flag.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flag.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || flag.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Compliance & Risk</span>
          <span>/</span>
          <span className="text-foreground">Risk Flags</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <AlertTriangle className="text-primary" />
            Risk Flags
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor and resolve compliance and risk issues
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Flags</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-destructive/50">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Critical</p>
            <p className="text-2xl font-semibold text-destructive mt-1">
              {stats.critical}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-warning/50">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Open/In Progress</p>
            <p className="text-2xl font-semibold text-warning mt-1">
              {stats.open}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-success/50">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Resolved</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.resolved}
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
            placeholder="Search flags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2.5 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="investigating">Investigating</option>
          <option value="resolved">Resolved</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          More Filters
        </button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active Risk Flags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Severity
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Entity
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Raised
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Deadline
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredFlags.map((flag) => (
                  <tr
                    key={flag.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedFlag(flag)}
                  >
                    <td className="py-4 px-4">
                      <StatusBadge variant={getSeverityVariant(flag.severity)}>
                        {flag.severity}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      {flag.type}
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm text-foreground">{flag.entity}</p>
                        <p className="text-xs text-muted-foreground">
                          {flag.entityType}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground max-w-xs truncate">
                      {flag.description}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(flag.raisedAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(flag.deadline).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge variant={getStatusVariant(flag.status)}>
                        {flag.status.replace("_", " ")}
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
        isOpen={!!selectedFlag}
        onClose={() => setSelectedFlag(null)}
        title="Risk Flag Details"
        subtitle={selectedFlag?.type}
      >
        {selectedFlag && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  selectedFlag.severity === "critical"
                    ? "bg-destructive/10"
                    : selectedFlag.severity === "high"
                      ? "bg-warning/10"
                      : "bg-primary/10"
                }`}
              >
                <AlertTriangle
                  size={24}
                  className={
                    selectedFlag.severity === "critical"
                      ? "text-destructive"
                      : selectedFlag.severity === "high"
                        ? "text-warning"
                        : "text-primary"
                  }
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {selectedFlag.type}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <StatusBadge
                    variant={getSeverityVariant(selectedFlag.severity)}
                  >
                    {selectedFlag.severity}
                  </StatusBadge>
                  <StatusBadge variant={getStatusVariant(selectedFlag.status)}>
                    {selectedFlag.status.replace("_", " ")}
                  </StatusBadge>
                </div>
              </div>
            </div>

            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Description</p>
              <p className="text-foreground">{selectedFlag.description}</p>
            </div>

            <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
              <Building2 size={20} className="text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">
                  {selectedFlag.entity}
                </p>
                <p className="text-sm text-muted-foreground">
                  {selectedFlag.entityType}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Raised By</span>
                  <span className="font-medium text-foreground">
                    {selectedFlag.raisedBy}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Raised Date</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedFlag.raisedAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Deadline</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedFlag.deadline).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Assigned To</span>
                  <span className="font-medium text-foreground">
                    {selectedFlag.assignedTo}
                  </span>
                </div>
              </div>
            </div>

            {selectedFlag.notes.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-foreground flex items-center gap-2">
                  <MessageSquare size={16} />
                  Notes
                </h4>
                <div className="space-y-2">
                  {selectedFlag.notes.map((note, i) => (
                    <div
                      key={i}
                      className="p-3 bg-muted/50 rounded-lg text-sm text-foreground"
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedFlag.status !== "resolved" && (
              <div className="flex gap-2 pt-4 border-t border-border">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-success text-success-foreground rounded-lg text-sm font-medium hover:bg-success/90 transition-colors">
                  <CheckCircle size={16} /> Resolve
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                  <Clock size={16} /> Escalate
                </button>
              </div>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
