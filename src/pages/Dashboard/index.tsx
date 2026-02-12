import { useEffect, useState } from "react";
import {
  Building2,
  FileCheck,
  TrendingUp,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import {
  GET_DASHBOARD_OVERVIEW,
  type DashboardStats,
  type ComplianceAlert,
  type LicenseApplication,
} from "@/features/dashboard";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  change?: { value: number; isPositive: boolean };
  subtitle?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  change,
  subtitle,
}) => (
  <Card className="hover-lift">
    <CardContent className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-3xl font-semibold text-foreground">{value}</p>
          {change && (
            <div className="flex items-center gap-1 text-sm">
              {change.isPositive ? (
                <ArrowUpRight size={14} className="text-success" />
              ) : (
                <ArrowDownRight size={14} className="text-destructive" />
              )}
              <span
                className={
                  change.isPositive ? "text-success" : "text-destructive"
                }
              >
                {change.value}%
              </span>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          )}
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className="p-3 bg-accent rounded-xl">
          <Icon size={24} className="text-accent-foreground" />
        </div>
      </div>
    </CardContent>
  </Card>
);

const SystemHealthIndicator: React.FC<{ health: string }> = ({ health }) => {
  const getHealthColor = () => {
    switch (health) {
      case "healthy":
        return "bg-success";
      case "degraded":
        return "bg-warning";
      case "critical":
        return "bg-destructive";
      default:
        return "bg-muted";
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span
        className={`w-2 h-2 rounded-full ${getHealthColor()} animate-pulse`}
      />
      <span className="text-sm font-medium capitalize">{health}</span>
    </div>
  );
};

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [alerts, setAlerts] = useState<ComplianceAlert[]>([]);
  const [recentApplications, setRecentApplications] = useState<
    LicenseApplication[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("📊 Dashboard - Fetching data...");
        const dashboardData = await GET_DASHBOARD_OVERVIEW();
        console.log("📊 Dashboard - Received data:", dashboardData);

        if (dashboardData) {
          console.log("📊 Dashboard - Setting stats:", dashboardData.stats);
          console.log(
            "📊 Dashboard - Setting alerts:",
            dashboardData.complianceAlerts,
          );
          console.log(
            "📊 Dashboard - Setting applications:",
            dashboardData.applications,
          );

          setStats(dashboardData.stats);
          setAlerts(dashboardData.complianceAlerts || []);
          setRecentApplications((dashboardData.applications || []).slice(0, 5));
        } else {
          console.warn("📊 Dashboard - No data returned from API");
        }
      } catch (error) {
        console.error("❌ Dashboard - Failed to fetch dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Platform overview and key metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          title="Licensed Brokers"
          value={stats?.activeBrokers || 0}
          icon={Building2}
          // change={{ value: 12, isPositive: true }}
          subtitle={`${stats?.totalBrokers || 0} total registered`}
        />
        <StatCard
          title="Pending Applications"
          value={stats?.pendingApplications || 0}
          icon={FileCheck}
          // change={{ value: 8, isPositive: false }}
        />
        <StatCard
          title="Active Markets"
          value={stats?.activeMarkets || 0}
          icon={TrendingUp}
        />
        <StatCard
          title="Compliance Alerts"
          value={stats?.complianceAlerts || 0}
          icon={AlertTriangle}
          // change={{ value: 3, isPositive: false }}
        />
      </div>

      {/* System Health */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity size={18} />
              System Health
            </CardTitle>
            <SystemHealthIndicator health={stats?.systemHealth || "healthy"} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Matching Engine", status: "healthy" },
              { label: "Settlement System", status: "healthy" },
              { label: "API Gateway", status: "healthy" },
              { label: "Database", status: "healthy" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
              >
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>
                <StatusBadge variant={getStatusVariant(item.status)} dot>
                  {item.status}
                </StatusBadge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <Card>
          <CardHeader>
            <CardTitle>Recent License Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentApplications.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No recent applications
                </p>
              ) : (
                recentApplications.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="font-medium text-foreground">
                        {app.participantName}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {app.licenseType} • {app.jurisdiction}
                      </p>
                    </div>
                    <StatusBadge variant={getStatusVariant(app.status)}>
                      {app.status.replace("_", " ")}
                    </StatusBadge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Compliance Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Compliance Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No active alerts
                </p>
              ) : (
                alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        alert.severity === "critical"
                          ? "bg-destructive/10"
                          : alert.severity === "high"
                            ? "bg-warning/10"
                            : "bg-muted"
                      }`}
                    >
                      <AlertTriangle
                        size={16}
                        className={
                          alert.severity === "critical"
                            ? "text-destructive"
                            : alert.severity === "high"
                              ? "text-warning"
                              : "text-muted-foreground"
                        }
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="font-medium text-foreground">
                        {alert.message}
                      </p>
                      {alert.participantName && (
                        <p className="text-sm text-muted-foreground">
                          {alert.participantName}
                        </p>
                      )}
                    </div>
                    <StatusBadge variant={getStatusVariant(alert.severity)}>
                      {alert.severity}
                    </StatusBadge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
