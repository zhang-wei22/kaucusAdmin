import { useState } from "react";
import {
  Activity,
  Server,
  Database,
  Wifi,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  RefreshCw,
  TrendingUp,
  Cpu,
  HardDrive,
  MemoryStick,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface SystemComponent {
  id: string;
  name: string;
  type: "service" | "database" | "cache" | "queue" | "api";
  status: "healthy" | "degraded" | "down";
  uptime: string;
  latency: string;
  cpu: number;
  memory: number;
  disk: number;
  lastCheck: string;
  incidents: number;
}

const systemComponents: SystemComponent[] = [
  {
    id: "SYS001",
    name: "Matching Engine",
    type: "service",
    status: "healthy",
    uptime: "99.99%",
    latency: "0.3ms",
    cpu: 45,
    memory: 62,
    disk: 34,
    lastCheck: "Just now",
    incidents: 0,
  },
  {
    id: "SYS002",
    name: "Primary Database",
    type: "database",
    status: "healthy",
    uptime: "99.98%",
    latency: "2.1ms",
    cpu: 38,
    memory: 78,
    disk: 56,
    lastCheck: "Just now",
    incidents: 0,
  },
  {
    id: "SYS003",
    name: "Read Replica",
    type: "database",
    status: "healthy",
    uptime: "99.97%",
    latency: "1.8ms",
    cpu: 22,
    memory: 65,
    disk: 56,
    lastCheck: "Just now",
    incidents: 0,
  },
  {
    id: "SYS004",
    name: "Redis Cache",
    type: "cache",
    status: "healthy",
    uptime: "99.99%",
    latency: "0.1ms",
    cpu: 12,
    memory: 45,
    disk: 8,
    lastCheck: "Just now",
    incidents: 0,
  },
  {
    id: "SYS005",
    name: "Message Queue",
    type: "queue",
    status: "degraded",
    uptime: "99.85%",
    latency: "15ms",
    cpu: 78,
    memory: 82,
    disk: 45,
    lastCheck: "Just now",
    incidents: 2,
  },
  {
    id: "SYS006",
    name: "API Gateway",
    type: "api",
    status: "healthy",
    uptime: "99.95%",
    latency: "45ms",
    cpu: 35,
    memory: 48,
    disk: 22,
    lastCheck: "Just now",
    incidents: 0,
  },
  {
    id: "SYS007",
    name: "Settlement Service",
    type: "service",
    status: "healthy",
    uptime: "99.98%",
    latency: "8ms",
    cpu: 28,
    memory: 55,
    disk: 18,
    lastCheck: "Just now",
    incidents: 0,
  },
  {
    id: "SYS008",
    name: "Notification Service",
    type: "service",
    status: "down",
    uptime: "98.50%",
    latency: "N/A",
    cpu: 0,
    memory: 0,
    disk: 25,
    lastCheck: "5 mins ago",
    incidents: 1,
  },
];

const latencyHistory = [
  { time: "00:00", matching: 0.3, api: 42, database: 2.0 },
  { time: "04:00", matching: 0.28, api: 38, database: 1.9 },
  { time: "08:00", matching: 0.35, api: 52, database: 2.5 },
  { time: "12:00", matching: 0.42, api: 65, database: 3.1 },
  { time: "16:00", matching: 0.38, api: 58, database: 2.8 },
  { time: "20:00", matching: 0.32, api: 48, database: 2.2 },
  { time: "Now", matching: 0.3, api: 45, database: 2.1 },
];

const incidents = [
  {
    id: "INC001",
    title: "Message Queue High Latency",
    severity: "warning",
    status: "investigating",
    startTime: "2025-01-31 10:15:00",
    component: "Message Queue",
    description: "Elevated latency detected in message processing",
  },
  {
    id: "INC002",
    title: "Notification Service Down",
    severity: "critical",
    status: "identified",
    startTime: "2025-01-31 09:45:00",
    component: "Notification Service",
    description: "Service unresponsive after deployment",
  },
  {
    id: "INC003",
    title: "API Rate Limit Adjustment",
    severity: "info",
    status: "resolved",
    startTime: "2025-01-30 14:30:00",
    endTime: "2025-01-30 15:00:00",
    component: "API Gateway",
    description: "Scheduled maintenance to adjust rate limits",
  },
];

export default function SystemHealth() {
  const [selectedComponent, setSelectedComponent] =
    useState<SystemComponent | null>(null);

  const healthyCount = systemComponents.filter(
    (c) => c.status === "healthy",
  ).length;
  const degradedCount = systemComponents.filter(
    (c) => c.status === "degraded",
  ).length;
  const downCount = systemComponents.filter((c) => c.status === "down").length;

  const overallStatus =
    downCount > 0 ? "critical" : degradedCount > 0 ? "degraded" : "healthy";

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "text-success";
      case "degraded":
        return "text-warning";
      case "down":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "database":
        return <Database size={18} />;
      case "cache":
        return <HardDrive size={18} />;
      case "queue":
        return <RefreshCw size={18} />;
      case "api":
        return <Wifi size={18} />;
      default:
        return <Server size={18} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Status */}
      <Card
        className={`${
          overallStatus === "healthy"
            ? "bg-success/5 border-success/20"
            : overallStatus === "degraded"
              ? "bg-warning/5 border-warning/20"
              : "bg-destructive/5 border-destructive/20"
        }`}
      >
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`p-4 rounded-2xl ${
                  overallStatus === "healthy"
                    ? "bg-success/10"
                    : overallStatus === "degraded"
                      ? "bg-warning/10"
                      : "bg-destructive/10"
                }`}
              >
                {overallStatus === "healthy" ? (
                  <CheckCircle size={32} className="text-success" />
                ) : overallStatus === "degraded" ? (
                  <AlertTriangle size={32} className="text-warning" />
                ) : (
                  <XCircle size={32} className="text-destructive" />
                )}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  {overallStatus === "healthy"
                    ? "All Systems Operational"
                    : overallStatus === "degraded"
                      ? "Partial System Degradation"
                      : "System Outage Detected"}
                </h2>
                <p className="text-muted-foreground">
                  {healthyCount} healthy • {degradedCount} degraded •{" "}
                  {downCount} down
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <RefreshCw size={16} />
                Refresh Status
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Activity size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">99.95%</p>
                <p className="text-sm text-muted-foreground">Avg Uptime</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Clock size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">45ms</p>
                <p className="text-sm text-muted-foreground">Avg Latency</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <AlertTriangle size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">3</p>
                <p className="text-sm text-muted-foreground">
                  Active Incidents
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <TrendingUp size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">2.4M</p>
                <p className="text-sm text-muted-foreground">Requests/day</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Latency Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={18} />
            Response Time Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={latencyHistory}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="time"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="api"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  name="API (ms)"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="database"
                  stroke="hsl(var(--success))"
                  strokeWidth={2}
                  name="Database (ms)"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Components Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {systemComponents.map((component) => (
          <Card
            key={component.id}
            className={`hover-lift cursor-pointer ${
              component.status === "down"
                ? "border-destructive/50"
                : component.status === "degraded"
                  ? "border-warning/50"
                  : ""
            }`}
            onClick={() => setSelectedComponent(component)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className={`p-2 rounded-lg ${
                      component.status === "healthy"
                        ? "bg-success/10"
                        : component.status === "degraded"
                          ? "bg-warning/10"
                          : "bg-destructive/10"
                    }`}
                  >
                    <span className={getStatusColor(component.status)}>
                      {getTypeIcon(component.type)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-sm">
                      {component.name}
                    </h3>
                    <p className="text-xs text-muted-foreground capitalize">
                      {component.type}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  variant={
                    component.status === "healthy"
                      ? "success"
                      : component.status === "degraded"
                        ? "warning"
                        : "destructive"
                  }
                  dot
                >
                  {component.status}
                </StatusBadge>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Uptime</p>
                  <p className="font-medium text-foreground">
                    {component.uptime}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Latency</p>
                  <p className="font-medium text-foreground">
                    {component.latency}
                  </p>
                </div>
              </div>

              {/* Resource Bars */}
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2">
                  <Cpu size={12} className="text-muted-foreground" />
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        component.cpu > 80
                          ? "bg-destructive"
                          : component.cpu > 60
                            ? "bg-warning"
                            : "bg-success"
                      }`}
                      style={{ width: `${component.cpu}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-8">
                    {component.cpu}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MemoryStick size={12} className="text-muted-foreground" />
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        component.memory > 80
                          ? "bg-destructive"
                          : component.memory > 60
                            ? "bg-warning"
                            : "bg-success"
                      }`}
                      style={{ width: `${component.memory}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-8">
                    {component.memory}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Incidents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle size={18} />
            Active Incidents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {incidents.map((incident) => (
              <div
                key={incident.id}
                className={`p-4 rounded-xl border ${
                  incident.severity === "critical"
                    ? "bg-destructive/5 border-destructive/20"
                    : incident.severity === "warning"
                      ? "bg-warning/5 border-warning/20"
                      : "bg-muted/50 border-border"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    {incident.severity === "critical" ? (
                      <XCircle size={18} className="text-destructive mt-0.5" />
                    ) : incident.severity === "warning" ? (
                      <AlertTriangle
                        size={18}
                        className="text-warning mt-0.5"
                      />
                    ) : (
                      <CheckCircle size={18} className="text-success mt-0.5" />
                    )}
                    <div>
                      <h4 className="font-medium text-foreground">
                        {incident.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {incident.description}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span>{incident.component}</span>
                        <span>Started: {incident.startTime}</span>
                      </div>
                    </div>
                  </div>
                  <StatusBadge
                    variant={
                      incident.status === "resolved"
                        ? "success"
                        : incident.status === "investigating"
                          ? "warning"
                          : "info"
                    }
                  >
                    {incident.status}
                  </StatusBadge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Component Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedComponent}
        onClose={() => setSelectedComponent(null)}
        title={selectedComponent?.name}
        subtitle={selectedComponent?.type}
        width="lg"
      >
        {selectedComponent && (
          <div className="p-6 space-y-6">
            {/* Status */}
            <Card
              className={`${
                selectedComponent.status === "healthy"
                  ? "bg-success/5 border-success/20"
                  : selectedComponent.status === "degraded"
                    ? "bg-warning/5 border-warning/20"
                    : "bg-destructive/5 border-destructive/20"
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {selectedComponent.status === "healthy" ? (
                      <CheckCircle size={24} className="text-success" />
                    ) : selectedComponent.status === "degraded" ? (
                      <AlertTriangle size={24} className="text-warning" />
                    ) : (
                      <XCircle size={24} className="text-destructive" />
                    )}
                    <div>
                      <p className="font-medium text-foreground capitalize">
                        {selectedComponent.status}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Last checked: {selectedComponent.lastCheck}
                      </p>
                    </div>
                  </div>
                  {selectedComponent.incidents > 0 && (
                    <span className="px-2 py-1 bg-destructive/10 text-destructive rounded text-sm font-medium">
                      {selectedComponent.incidents} incident(s)
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Uptime</p>
                <p className="text-2xl font-bold text-foreground">
                  {selectedComponent.uptime}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Latency</p>
                <p className="text-2xl font-bold text-foreground">
                  {selectedComponent.latency}
                </p>
              </div>
            </div>

            {/* Resource Usage */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Resource Usage</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Cpu size={14} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">CPU</span>
                    </div>
                    <span className="text-sm font-medium">
                      {selectedComponent.cpu}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        selectedComponent.cpu > 80
                          ? "bg-destructive"
                          : selectedComponent.cpu > 60
                            ? "bg-warning"
                            : "bg-success"
                      }`}
                      style={{ width: `${selectedComponent.cpu}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MemoryStick
                        size={14}
                        className="text-muted-foreground"
                      />
                      <span className="text-sm text-foreground">Memory</span>
                    </div>
                    <span className="text-sm font-medium">
                      {selectedComponent.memory}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        selectedComponent.memory > 80
                          ? "bg-destructive"
                          : selectedComponent.memory > 60
                            ? "bg-warning"
                            : "bg-success"
                      }`}
                      style={{ width: `${selectedComponent.memory}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <HardDrive size={14} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">Disk</span>
                    </div>
                    <span className="text-sm font-medium">
                      {selectedComponent.disk}%
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        selectedComponent.disk > 80
                          ? "bg-destructive"
                          : selectedComponent.disk > 60
                            ? "bg-warning"
                            : "bg-success"
                      }`}
                      style={{ width: `${selectedComponent.disk}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-2">
              <button className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Restart Service
              </button>
              <button className="px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                View Logs
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
