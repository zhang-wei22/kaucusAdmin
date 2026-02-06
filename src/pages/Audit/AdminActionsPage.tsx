import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Search, Filter, Clock, Eye, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockAdminActions = [
  {
    id: "AA001",
    action: "Updated License Status",
    actor: "Sarah Okonkwo",
    actorRole: "Compliance Officer",
    target: "Meridian Capital Partners",
    targetType: "Broker",
    details: "Changed license status from 'under_review' to 'approved'",
    timestamp: "2025-01-29T14:32:15Z",
    ipAddress: "192.168.1.100",
    sessionId: "sess_abc123",
  },
  {
    id: "AA002",
    action: "Created Admin User",
    actor: "John Adeyemi",
    actorRole: "Super Admin",
    target: "David Osei",
    targetType: "Admin User",
    details: "Created new admin account with Finance Admin role",
    timestamp: "2025-01-29T11:20:00Z",
    ipAddress: "192.168.1.50",
    sessionId: "sess_def456",
  },
  {
    id: "AA003",
    action: "Suspended Entity",
    actor: "Sarah Okonkwo",
    actorRole: "Compliance Officer",
    target: "Gold Coast Trading",
    targetType: "Dealer",
    details:
      "Suspended due to compliance violation - missing quarterly reports",
    timestamp: "2025-01-28T16:45:30Z",
    ipAddress: "192.168.1.100",
    sessionId: "sess_ghi789",
  },
  {
    id: "AA004",
    action: "Approved Payout",
    actor: "David Osei",
    actorRole: "Finance Admin",
    target: "Payout #PAY-2025-0142",
    targetType: "Payout Request",
    details: "Approved payout of $125,000 to Sahara Securities Ltd",
    timestamp: "2025-01-28T10:15:00Z",
    ipAddress: "192.168.1.75",
    sessionId: "sess_jkl012",
  },
  {
    id: "AA005",
    action: "Modified Trading Pair",
    actor: "Michael Chen",
    actorRole: "Market Admin",
    target: "BTC/USD",
    targetType: "Trading Pair",
    details: "Updated trading fees from 0.1% to 0.08%",
    timestamp: "2025-01-27T14:30:00Z",
    ipAddress: "192.168.1.60",
    sessionId: "sess_mno345",
  },
  {
    id: "AA006",
    action: "Document Verification",
    actor: "Sarah Okonkwo",
    actorRole: "Compliance Officer",
    target: "Atlas Issuing House",
    targetType: "Issuing House",
    details: "Verified business registration certificate",
    timestamp: "2025-01-27T11:00:00Z",
    ipAddress: "192.168.1.100",
    sessionId: "sess_pqr678",
  },
  {
    id: "AA007",
    action: "Reset User Password",
    actor: "John Adeyemi",
    actorRole: "Super Admin",
    target: "Amina Hassan",
    targetType: "Admin User",
    details: "Password reset initiated at user request",
    timestamp: "2025-01-26T09:45:00Z",
    ipAddress: "192.168.1.50",
    sessionId: "sess_stu901",
  },
  {
    id: "AA008",
    action: "System Control Toggle",
    actor: "Mike Tech",
    actorRole: "System Admin",
    target: "API Access",
    targetType: "System Control",
    details: "Disabled API access for maintenance",
    timestamp: "2025-01-25T22:00:00Z",
    ipAddress: "192.168.1.25",
    sessionId: "sess_vwx234",
  },
];

export default function AdminActionsPage() {
  const [selectedAction, setSelectedAction] = useState<
    (typeof mockAdminActions)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("7days");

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
          <span className="text-foreground">Admin Actions</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <User className="text-primary" />
              Admin Actions
            </h1>
            <p className="text-muted-foreground mt-1">
              Track all administrative activities
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
            <Download size={16} />
            Export Logs
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Today's Actions</p>
            <p className="text-2xl font-semibold text-foreground mt-1">24</p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">This Week</p>
            <p className="text-2xl font-semibold text-foreground mt-1">156</p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Active Admins</p>
            <p className="text-2xl font-semibold text-foreground mt-1">5</p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Critical Actions</p>
            <p className="text-2xl font-semibold text-warning mt-1">3</p>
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
            placeholder="Search actions, actors, targets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="px-4 py-2.5 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="24hours">Last 24 Hours</option>
          <option value="7days">Last 7 Days</option>
          <option value="30days">Last 30 Days</option>
          <option value="90days">Last 90 Days</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          More Filters
        </button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Action Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Timestamp
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Action
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actor
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Target
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    IP Address
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockAdminActions.map((action) => (
                  <tr
                    key={action.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedAction(action)}
                  >
                    <td className="py-4 px-4 text-sm text-muted-foreground whitespace-nowrap">
                      {new Date(action.timestamp).toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-foreground">
                        {action.action}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm text-foreground">
                          {action.actor}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {action.actorRole}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm text-foreground">
                          {action.target}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {action.targetType}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm font-mono text-muted-foreground">
                      {action.ipAddress}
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
        isOpen={!!selectedAction}
        onClose={() => setSelectedAction(null)}
        title="Action Details"
        subtitle={selectedAction?.action}
      >
        {selectedAction && (
          <div className="space-y-6">
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-sm text-muted-foreground">Action</p>
              <p className="text-lg font-semibold text-foreground">
                {selectedAction.action}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Actor</p>
                <p className="font-medium text-foreground">
                  {selectedAction.actor}
                </p>
                <p className="text-xs text-muted-foreground">
                  {selectedAction.actorRole}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Target</p>
                <p className="font-medium text-foreground">
                  {selectedAction.target}
                </p>
                <p className="text-xs text-muted-foreground">
                  {selectedAction.targetType}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Details</h4>
              <p className="text-sm text-muted-foreground p-4 bg-muted/50 rounded-lg">
                {selectedAction.details}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Metadata</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Timestamp</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedAction.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">IP Address</span>
                  <span className="font-mono text-foreground">
                    {selectedAction.ipAddress}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Session ID</span>
                  <span className="font-mono text-foreground text-sm">
                    {selectedAction.sessionId}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
