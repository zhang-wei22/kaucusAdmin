import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  CircleGauge,
  Search,
  Download,
  Loader2,
  UserPlus,
  LogIn,
  ShieldAlert,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import ApiClient from "@/exchange/client";

interface MetricsResponse {
  signups: Record<string, number>;
  sucessful_logins: Record<string, number>;
  failed_logins: Record<string, number>;
  pending_applications: number;
}

interface DayMetric {
  date: string;
  signups: number;
  successfulLogins: number;
  failedLogins: number;
}

export default function MetricsPage() {
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<DayMetric | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        setLoading(true);
        const { data } = await new ApiClient("auth").get("admin/metrics");
        setMetrics(data);
        setError(null);
      } catch (err: any) {
        console.error("Failed to fetch metrics:", err);
        setError(err?.response?.data?.message || "Failed to fetch metrics");
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  // Merge all dates into a unified sorted table
  const dailyMetrics = useMemo(() => {
    if (!metrics) return [];

    const allDates = new Set<string>();
    Object.keys(metrics.signups).forEach((d) => allDates.add(d));
    Object.keys(metrics.sucessful_logins).forEach((d) => allDates.add(d));
    Object.keys(metrics.failed_logins).forEach((d) => allDates.add(d));

    return Array.from(allDates)
      .sort((a, b) => b.localeCompare(a))
      .map((date) => ({
        date,
        signups: metrics.signups[date] || 0,
        successfulLogins: metrics.sucessful_logins[date] || 0,
        failedLogins: metrics.failed_logins[date] || 0,
      }));
  }, [metrics]);

  const totals = useMemo(() => {
    if (!metrics) return { signups: 0, successfulLogins: 0, failedLogins: 0, pendingApplications: 0 };
    return {
      signups: Object.values(metrics.signups).reduce((a, b) => a + b, 0),
      successfulLogins: Object.values(metrics.sucessful_logins).reduce((a, b) => a + b, 0),
      failedLogins: Object.values(metrics.failed_logins).reduce((a, b) => a + b, 0),
      pendingApplications: metrics.pending_applications,
    };
  }, [metrics]);

  const LIMIT = 25;

  const filteredMetrics = dailyMetrics.filter((day) => {
    if (!searchTerm) return true;
    return day.date.includes(searchTerm);
  });

  const totalPages = Math.ceil(filteredMetrics.length / LIMIT);
  const paginatedMetrics = filteredMetrics.slice(
    (page - 1) * LIMIT,
    page * LIMIT
  );

  // Reset to page 1 when search changes
  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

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
          <span className="text-foreground">Metrics</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <CircleGauge className="text-primary" />
              Metrics
            </h1>
            <p className="text-muted-foreground mt-1">
              Monitor platform activity metrics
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
            <div className="flex items-center gap-2 mb-1">
              <UserPlus size={16} className="text-primary" />
              <p className="text-sm text-muted-foreground">Total Signups</p>
            </div>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {loading ? "..." : totals.signups}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <LogIn size={16} className="text-success" />
              <p className="text-sm text-muted-foreground">Successful Logins</p>
            </div>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {loading ? "..." : totals.successfulLogins.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-destructive/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <ShieldAlert size={16} className="text-destructive" />
              <p className="text-sm text-muted-foreground">Failed Logins</p>
            </div>
            <p className="text-2xl font-semibold text-destructive mt-1">
              {loading ? "..." : totals.failedLogins}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-warning/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock size={16} className="text-warning" />
              <p className="text-sm text-muted-foreground">Pending Applications</p>
            </div>
            <p className="text-2xl font-semibold text-warning mt-1">
              {loading ? "..." : totals.pendingApplications}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by date (e.g. 2026-03)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Signups
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Successful Logins
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Failed Logins
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Login Success Rate
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center">
                      <Loader2
                        className="animate-spin text-muted-foreground mx-auto"
                        size={24}
                      />
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-12 text-center text-destructive"
                    >
                      {error}
                    </td>
                  </tr>
                ) : paginatedMetrics.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-12 text-center text-muted-foreground"
                    >
                      No metrics found
                    </td>
                  </tr>
                ) : (
                  paginatedMetrics.map((day) => {
                    const totalLogins = day.successfulLogins + day.failedLogins;
                    const successRate =
                      totalLogins > 0
                        ? Math.round((day.successfulLogins / totalLogins) * 100)
                        : null;

                    return (
                      <tr
                        key={day.date}
                        className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => setSelectedDay(day)}
                      >
                        <td className="py-4 px-4 text-sm font-medium text-foreground">
                          {new Date(day.date + "T00:00:00").toLocaleDateString(
                            undefined,
                            {
                              weekday: "short",
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </td>
                        <td className="py-4 px-4">
                          {day.signups > 0 ? (
                            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                              <UserPlus size={14} className="text-primary" />
                              {day.signups}
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              0
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          {day.successfulLogins > 0 ? (
                            <span className="text-sm font-medium text-foreground">
                              {day.successfulLogins}
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              0
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          {day.failedLogins > 0 ? (
                            <span className="text-sm font-medium text-destructive">
                              {day.failedLogins}
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              0
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          {successRate !== null ? (
                            <StatusBadge
                              variant={
                                successRate >= 90
                                  ? "success"
                                  : successRate >= 70
                                    ? "warning"
                                    : "destructive"
                              }
                            >
                              {successRate}%
                            </StatusBadge>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              --
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Page {page} of {totalPages || 1}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1 || loading}
                className="flex items-center gap-1 px-3 py-1.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={16} />
                Previous
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages || loading}
                className="flex items-center gap-1 px-3 py-1.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Side Drawer */}
      <SideDrawer
        isOpen={!!selectedDay}
        onClose={() => setSelectedDay(null)}
        title="Day Details"
        subtitle={selectedDay?.date}
      >
        {selectedDay && (
          <div className="space-y-6">
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="text-lg font-semibold text-foreground">
                {new Date(selectedDay.date + "T00:00:00").toLocaleDateString(
                  undefined,
                  {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <UserPlus size={14} className="text-primary" />
                  <p className="text-sm text-muted-foreground">Signups</p>
                </div>
                <p className="text-2xl font-semibold text-foreground">
                  {selectedDay.signups}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <LogIn size={14} className="text-success" />
                  <p className="text-sm text-muted-foreground">
                    Successful Logins
                  </p>
                </div>
                <p className="text-2xl font-semibold text-foreground">
                  {selectedDay.successfulLogins}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldAlert size={14} className="text-destructive" />
                  <p className="text-sm text-muted-foreground">Failed Logins</p>
                </div>
                <p className="text-2xl font-semibold text-destructive">
                  {selectedDay.failedLogins}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">
                  Success Rate
                </p>
                {(() => {
                  const total =
                    selectedDay.successfulLogins + selectedDay.failedLogins;
                  const rate =
                    total > 0
                      ? Math.round(
                          (selectedDay.successfulLogins / total) * 100
                        )
                      : null;
                  return rate !== null ? (
                    <p className="text-2xl font-semibold text-foreground">
                      {rate}%
                    </p>
                  ) : (
                    <p className="text-2xl font-semibold text-muted-foreground">
                      --
                    </p>
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
