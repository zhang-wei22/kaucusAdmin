import { Link } from "react-router-dom";
import { Server, Activity, Database, Wifi, Shield, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";

const systemComponents = [
  {
    id: 1,
    name: "Matching Engine",
    status: "healthy",
    uptime: "99.99%",
    latency: "0.3ms",
  },
  {
    id: 2,
    name: "Settlement System",
    status: "healthy",
    uptime: "99.98%",
    latency: "1.2ms",
  },
  {
    id: 3,
    name: "API Gateway",
    status: "healthy",
    uptime: "99.95%",
    latency: "45ms",
  },
  {
    id: 4,
    name: "Database Cluster",
    status: "healthy",
    uptime: "99.99%",
    latency: "2.1ms",
  },
  {
    id: 5,
    name: "Message Queue",
    status: "healthy",
    uptime: "99.97%",
    latency: "0.8ms",
  },
  {
    id: 6,
    name: "Cache Layer",
    status: "healthy",
    uptime: "99.99%",
    latency: "0.1ms",
  },
];

const recentIncidents = [
  {
    id: 1,
    title: "API rate limit adjustment",
    severity: "low",
    time: "2 hours ago",
    status: "resolved",
  },
  {
    id: 2,
    title: "Database failover test",
    severity: "info",
    time: "1 day ago",
    status: "resolved",
  },
];

export default function InfrastructurePage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Infrastructure</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Server className="text-primary" />
            Infrastructure
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor system health, performance, and infrastructure components
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          "System Health",
          "Matching Engine",
          "Wallets & Treasury",
          "Settlement",
          "APIs & Webhooks",
        ].map((tab) => (
          <button
            key={tab}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overall Status */}
      <Card className="bg-success/5 border-success/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-success/10 rounded-xl">
                <Activity className="text-success" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  All Systems Operational
                </h2>
                <p className="text-muted-foreground">Last checked: Just now</p>
              </div>
            </div>
            <StatusBadge variant="success" dot>
              Healthy
            </StatusBadge>
          </div>
        </CardContent>
      </Card>

      {/* System Components Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {systemComponents.map((component) => (
          <Card key={component.id} className="hover-lift">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent rounded-lg">
                    {component.name === "Database Cluster" ? (
                      <Database size={18} className="text-accent-foreground" />
                    ) : component.name === "API Gateway" ? (
                      <Wifi size={18} className="text-accent-foreground" />
                    ) : (
                      <Server size={18} className="text-accent-foreground" />
                    )}
                  </div>
                  <span className="font-medium text-foreground">
                    {component.name}
                  </span>
                </div>
                <StatusBadge variant="success" dot>
                  {component.status}
                </StatusBadge>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Uptime</p>
                  <p className="font-semibold text-foreground">
                    {component.uptime}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Latency</p>
                  <p className="font-semibold text-foreground">
                    {component.latency}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Incidents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield size={18} />
              Recent Incidents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentIncidents.map((incident) => (
                <div
                  key={incident.id}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {incident.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock size={12} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {incident.time}
                      </span>
                    </div>
                  </div>
                  <StatusBadge variant="success">{incident.status}</StatusBadge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* API Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi size={18} />
              API Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Requests Today", value: "2.4M" },
                { label: "Avg Response Time", value: "45ms" },
                { label: "Error Rate", value: "0.01%" },
                { label: "Active Connections", value: "1,247" },
              ].map((stat) => (
                <div key={stat.label} className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-xl font-semibold text-foreground mt-1">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
