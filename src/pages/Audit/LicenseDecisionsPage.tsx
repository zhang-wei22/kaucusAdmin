import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileCheck,
  Search,
  Filter,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockLicenseDecisions = [
  {
    id: "LD001",
    entity: "Meridian Capital Partners",
    entityType: "Broker",
    licenseType: "Securities Broker License",
    decision: "approved",
    decidedBy: "Sarah Okonkwo",
    decidedAt: "2025-01-29T14:32:15Z",
    reason: "All documents verified and requirements met",
    reviewDuration: "5 days",
    submittedAt: "2025-01-24T10:00:00Z",
  },
  {
    id: "LD002",
    entity: "TechStart Investments",
    entityType: "Dealer",
    licenseType: "Dealer License",
    decision: "rejected",
    decidedBy: "John Adeyemi",
    decidedAt: "2025-01-28T16:20:00Z",
    reason: "Insufficient capital - minimum requirement not met",
    reviewDuration: "3 days",
    submittedAt: "2025-01-25T11:30:00Z",
  },
  {
    id: "LD003",
    entity: "Atlas Issuing House",
    entityType: "Issuing House",
    licenseType: "Issuing House Registration",
    decision: "approved",
    decidedBy: "Sarah Okonkwo",
    decidedAt: "2025-01-27T11:00:00Z",
    reason: "Renewal approved - all compliance requirements satisfied",
    reviewDuration: "7 days",
    submittedAt: "2025-01-20T09:00:00Z",
  },
  {
    id: "LD004",
    entity: "Sahara Securities Ltd",
    entityType: "Broker",
    licenseType: "Capital Market License",
    decision: "pending",
    decidedBy: null,
    decidedAt: null,
    reason: null,
    reviewDuration: null,
    submittedAt: "2025-01-28T14:00:00Z",
  },
  {
    id: "LD005",
    entity: "Nile Market Makers",
    entityType: "Market Maker",
    licenseType: "Market Making Authorization",
    decision: "approved",
    decidedBy: "Sarah Okonkwo",
    decidedAt: "2025-01-25T10:30:00Z",
    reason: "All criteria met including capital adequacy",
    reviewDuration: "4 days",
    submittedAt: "2025-01-21T08:45:00Z",
  },
  {
    id: "LD006",
    entity: "Gold Coast Trading",
    entityType: "Dealer",
    licenseType: "Dealer License",
    decision: "suspended",
    decidedBy: "John Adeyemi",
    decidedAt: "2025-01-24T15:00:00Z",
    reason:
      "Compliance violation - missing quarterly reports for 2 consecutive quarters",
    reviewDuration: "1 day",
    submittedAt: "2025-01-23T10:00:00Z",
  },
];

export default function LicenseDecisionsPage() {
  const [selectedDecision, setSelectedDecision] = useState<
    (typeof mockLicenseDecisions)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDecision, setFilterDecision] = useState<string>("all");

  const stats = {
    total: mockLicenseDecisions.length,
    approved: mockLicenseDecisions.filter((d) => d.decision === "approved")
      .length,
    rejected: mockLicenseDecisions.filter((d) => d.decision === "rejected")
      .length,
    pending: mockLicenseDecisions.filter((d) => d.decision === "pending")
      .length,
    suspended: mockLicenseDecisions.filter((d) => d.decision === "suspended")
      .length,
  };

  const getDecisionVariant = (decision: string) => {
    switch (decision) {
      case "approved":
        return "success";
      case "rejected":
        return "destructive";
      case "pending":
        return "warning";
      case "suspended":
        return "destructive";
      default:
        return "muted";
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case "approved":
        return <CheckCircle size={16} className="text-success" />;
      case "rejected":
        return <XCircle size={16} className="text-destructive" />;
      case "pending":
        return <Clock size={16} className="text-warning" />;
      case "suspended":
        return <XCircle size={16} className="text-destructive" />;
      default:
        return null;
    }
  };

  const filteredDecisions = mockLicenseDecisions.filter((d) => {
    const matchesSearch =
      d.entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.licenseType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterDecision === "all" || d.decision === filterDecision;
    return matchesSearch && matchesFilter;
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
          <span className="text-foreground">Audit & Logs</span>
          <span>/</span>
          <span className="text-foreground">License Decisions</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <FileCheck className="text-primary" />
              License Decisions
            </h1>
            <p className="text-muted-foreground mt-1">
              Audit trail for all licensing decisions
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Decisions</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Approved</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.approved}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Rejected</p>
            <p className="text-2xl font-semibold text-destructive mt-1">
              {stats.rejected}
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
            placeholder="Search entities, license types..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <select
          value={filterDecision}
          onChange={(e) => setFilterDecision(e.target.value)}
          className="px-4 py-2.5 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">All Decisions</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="pending">Pending</option>
          <option value="suspended">Suspended</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          More Filters
        </button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Decision History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Entity
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    License Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Decision
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Decided By
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Review Time
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDecisions.map((decision) => (
                  <tr
                    key={decision.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedDecision(decision)}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {decision.entity}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {decision.entityType}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {decision.licenseType}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {getDecisionIcon(decision.decision)}
                        <StatusBadge
                          variant={getDecisionVariant(decision.decision)}
                        >
                          {decision.decision}
                        </StatusBadge>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {decision.decidedBy || "-"}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {decision.decidedAt
                        ? new Date(decision.decidedAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {decision.reviewDuration || "-"}
                    </td>
                    <td className="py-4 px-4">
                      <button className="p-2 hover:bg-muted rounded-lg transition-colors">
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

      {/* Side Drawer */}
      <SideDrawer
        isOpen={!!selectedDecision}
        onClose={() => setSelectedDecision(null)}
        title="Decision Details"
        subtitle={selectedDecision?.licenseType}
      >
        {selectedDecision && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  selectedDecision.decision === "approved"
                    ? "bg-success/10"
                    : selectedDecision.decision === "rejected" ||
                        selectedDecision.decision === "suspended"
                      ? "bg-destructive/10"
                      : "bg-warning/10"
                }`}
              >
                {selectedDecision.decision === "approved" ? (
                  <CheckCircle size={24} className="text-success" />
                ) : selectedDecision.decision === "rejected" ||
                  selectedDecision.decision === "suspended" ? (
                  <XCircle size={24} className="text-destructive" />
                ) : (
                  <Clock size={24} className="text-warning" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground capitalize">
                  {selectedDecision.decision}
                </h3>
                <p className="text-muted-foreground">
                  {selectedDecision.entity}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Entity Type</p>
                <p className="font-medium text-foreground">
                  {selectedDecision.entityType}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Review Duration</p>
                <p className="font-medium text-foreground">
                  {selectedDecision.reviewDuration || "Pending"}
                </p>
              </div>
            </div>

            {selectedDecision.reason && (
              <div className="space-y-2">
                <h4 className="font-medium text-foreground">Decision Reason</h4>
                <p className="text-sm text-muted-foreground p-4 bg-muted/50 rounded-lg">
                  {selectedDecision.reason}
                </p>
              </div>
            )}

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Timeline</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Submitted</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedDecision.submittedAt).toLocaleString()}
                  </span>
                </div>
                {selectedDecision.decidedAt && (
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Decided</span>
                    <span className="font-medium text-foreground">
                      {new Date(selectedDecision.decidedAt).toLocaleString()}
                    </span>
                  </div>
                )}
                {selectedDecision.decidedBy && (
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Decided By</span>
                    <span className="font-medium text-foreground">
                      {selectedDecision.decidedBy}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
