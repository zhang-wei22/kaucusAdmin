import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Server,
  Search,
  Filter,
  Download,
  AlertTriangle,
  CheckCircle,
  Info,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockSystemEvents = [
  {
    id: "SE001",
    event: "API Rate Limit Exceeded",
    category: "API",
    severity: "warning",
    source: "API Gateway",
    message: "Rate limit exceeded for IP 203.45.67.89",
    timestamp: "2025-01-29T14:32:15Z",
    resolved: true,
    resolvedAt: "2025-01-29T14:33:00Z",
  },
  {
    id: "SE002",
    event: "Database Connection Pool Exhausted",
    category: "Database",
    severity: "critical",
    source: "PostgreSQL",
    message: "Connection pool exhausted - max connections reached",
    timestamp: "2025-01-29T10:15:00Z",
    resolved: true,
    resolvedAt: "2025-01-29T10:18:00Z",
  },
  {
    id: "SE003",
    event: "Successful Deployment",
    category: "Deployment",
    severity: "info",
    source: "CI/CD Pipeline",
    message: "Version 2.4.1 deployed successfully to production",
    timestamp: "2025-01-28T22:00:00Z",
    resolved: true,
    resolvedAt: null,
  },
  {
    id: "SE004",
    event: "SSL Certificate Renewal",
    category: "Security",
    severity: "info",
    source: "Certificate Manager",
    message: "SSL certificate renewed for api.kaucus.com",
    timestamp: "2025-01-28T04:00:00Z",
    resolved: true,
    resolvedAt: null,
  },
  {
    id: "SE005",
    event: "High Memory Usage",
    category: "Infrastructure",
    severity: "warning",
    source: "Monitoring",
    message: "Memory usage exceeded 85% threshold on app-server-01",
    timestamp: "2025-01-27T16:45:00Z",
    resolved: true,
    resolvedAt: "2025-01-27T17:00:00Z",
  },
  {
    id: "SE006",
    event: "Failed Login Attempts",
    category: "Security",
    severity: "warning",
    source: "Auth Service",
    message: "5 failed login attempts from IP 192.168.1.200",
    timestamp: "2025-01-27T14:30:00Z",
    resolved: true,
    resolvedAt: null,
  },
  {
    id: "SE007",
    event: "Backup Completed",
    category: "Backup",
    severity: "info",
    source: "Backup Service",
    message: "Daily database backup completed successfully",
    timestamp: "2025-01-27T03:00:00Z",
    resolved: true,
    resolvedAt: null,
  },
  {
    id: "SE008",
    event: "Service Restart",
    category: "Infrastructure",
    severity: "info",
    source: "Orchestrator",
    message: "Trading service restarted due to health check failure",
    timestamp: "2025-01-26T08:15:00Z",
    resolved: true,
    resolvedAt: "2025-01-26T08:16:00Z",
  },
];

export default function SystemEventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<
    (typeof mockSystemEvents)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSeverity, setFilterSeverity] = useState<string>("all");

  const stats = {
    total: mockSystemEvents.length,
    critical: mockSystemEvents.filter((e) => e.severity === "critical").length,
    warning: mockSystemEvents.filter((e) => e.severity === "warning").length,
    info: mockSystemEvents.filter((e) => e.severity === "info").length,
  };

  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case "critical":
        return "destructive";
      case "warning":
        return "warning";
      case "info":
        return "primary";
      default:
        return "muted";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <XCircle size={16} className="text-destructive" />;
      case "warning":
        return <AlertTriangle size={16} className="text-warning" />;
      case "info":
        return <Info size={16} className="text-primary" />;
      default:
        return null;
    }
  };

  const filteredEvents = mockSystemEvents.filter((e) => {
    const matchesSearch =
      e.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity =
      filterSeverity === "all" || e.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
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
          <span className="text-foreground">System Events</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Server className="text-primary" />
              System Events
            </h1>
            <p className="text-muted-foreground mt-1">
              Monitor infrastructure and system events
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
            <p className="text-sm text-muted-foreground">Total Events</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-destructive/30">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Critical</p>
            <p className="text-2xl font-semibold text-destructive mt-1">
              {stats.critical}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-warning/30">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Warning</p>
            <p className="text-2xl font-semibold text-warning mt-1">
              {stats.warning}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Info</p>
            <p className="text-2xl font-semibold text-primary mt-1">
              {stats.info}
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
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <select
          value={filterSeverity}
          onChange={(e) => setFilterSeverity(e.target.value)}
          className="px-4 py-2.5 border border-input rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">All Severities</option>
          <option value="critical">Critical</option>
          <option value="warning">Warning</option>
          <option value="info">Info</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          More Filters
        </button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Event Log</CardTitle>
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
                    Event
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Category
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Source
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Timestamp
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event) => (
                  <tr
                    key={event.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedEvent(event)}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {getSeverityIcon(event.severity)}
                        <StatusBadge
                          variant={getSeverityVariant(event.severity)}
                        >
                          {event.severity}
                        </StatusBadge>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      {event.event}
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                        {event.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {event.source}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(event.timestamp).toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      {event.resolved ? (
                        <CheckCircle size={16} className="text-success" />
                      ) : (
                        <AlertTriangle size={16} className="text-warning" />
                      )}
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
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        title="Event Details"
        subtitle={selectedEvent?.category}
      >
        {selectedEvent && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  selectedEvent.severity === "critical"
                    ? "bg-destructive/10"
                    : selectedEvent.severity === "warning"
                      ? "bg-warning/10"
                      : "bg-primary/10"
                }`}
              >
                {getSeverityIcon(selectedEvent.severity)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {selectedEvent.event}
                </h3>
                <StatusBadge
                  variant={getSeverityVariant(selectedEvent.severity)}
                >
                  {selectedEvent.severity}
                </StatusBadge>
              </div>
            </div>

            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Message</p>
              <p className="text-foreground">{selectedEvent.message}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="font-medium text-foreground">
                  {selectedEvent.category}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Source</p>
                <p className="font-medium text-foreground">
                  {selectedEvent.source}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Timeline</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Occurred</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedEvent.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Status</span>
                  <span className="flex items-center gap-2">
                    {selectedEvent.resolved ? (
                      <>
                        <CheckCircle size={14} className="text-success" />
                        <span className="text-success">Resolved</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={14} className="text-warning" />
                        <span className="text-warning">Active</span>
                      </>
                    )}
                  </span>
                </div>
                {selectedEvent.resolvedAt && (
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Resolved At</span>
                    <span className="font-medium text-foreground">
                      {new Date(selectedEvent.resolvedAt).toLocaleString()}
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
