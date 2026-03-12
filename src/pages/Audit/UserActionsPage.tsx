import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Search,
  Filter,
  Eye,
  Download,
  Mail,
  Shield,
  Globe,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import ApiClient from "@/exchange/client";

interface ActivityUser {
  email: string;
  uid: string;
  role: string;
  level: number;
  otp: boolean;
  state: string;
  referral_uid: string | null;
  data: unknown | null;
  username: string | null;
}

interface Activity {
  user_ip: string;
  user_ip_country: string;
  user_agent: string;
  topic: string;
  action: string;
  result: string;
  data: unknown | null;
  user: ActivityUser;
  created_at: string;
}

const LIMIT = 25;

export default function UserActionsPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAction, setSelectedAction] = useState<Activity | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("7days");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchActivities = async (pageNum: number) => {
    try {
      setLoading(true);
      const { data } = await new ApiClient("auth").get(
        `admin/activities?page=${pageNum}&limit=${LIMIT}`
      );
      setActivities(data);
      setHasMore(data.length >= LIMIT);
      setError(null);
    } catch (err: any) {
      console.error("Failed to fetch activities:", err);
      setError(err?.response?.data?.message || "Failed to fetch activities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities(page);
  }, [page]);

  const filteredActivities = activities.filter((activity) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      activity.user.email?.toLowerCase().includes(term) ||
      activity.action?.toLowerCase().includes(term) ||
      activity.topic?.toLowerCase().includes(term) ||
      activity.user_ip?.toLowerCase().includes(term) ||
      activity.user_ip_country?.toLowerCase().includes(term) ||
      activity.result?.toLowerCase().includes(term)
    );
  });

  // Get unique user from the first activity (for the user info card)
  const activityUser = activities.length > 0 ? activities[0].user : null;

  const getResultVariant = (result: string) => {
    switch (result) {
      case "succeed":
        return "active";
      case "failed":
        return "rejected";
      default:
        return "pending";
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
          <span className="text-foreground">Audit & Logs</span>
          <span>/</span>
          <span className="text-foreground">User Actions</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <User className="text-primary" />
              User Actions
            </h1>
            <p className="text-muted-foreground mt-1">
              Track all user activities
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

      {/* User Info Card - commented out for now */}
      {/* {!loading && !error && activityUser && (
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="text-primary" size={28} />
              </div>
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Mail size={12} />
                    Email
                  </p>
                  <p className="text-sm font-medium text-foreground mt-0.5">
                    {activityUser.email}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">UID</p>
                  <p className="text-sm font-mono font-medium text-foreground mt-0.5">
                    {activityUser.uid}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Shield size={12} />
                    Role
                  </p>
                  <p className="text-sm font-medium text-foreground mt-0.5 capitalize">
                    {activityUser.role}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">State</p>
                  <StatusBadge variant={getStatusVariant(activityUser.state)}>
                    {activityUser.state}
                  </StatusBadge>
                </div>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Level:</span>
                  <span className="font-medium">{activityUser.level}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">OTP:</span>
                  <span className="font-medium">
                    {activityUser.otp ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )} */}

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by email, action, IP, country..."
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
                    User
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Topic
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Action
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Result
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    IP Address
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Country
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center">
                      <Loader2
                        className="animate-spin text-muted-foreground mx-auto"
                        size={24}
                      />
                    </td>
                  </tr>
                ) : filteredActivities.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-12 text-center text-muted-foreground"
                    >
                      No activities found
                    </td>
                  </tr>
                ) : (
                  filteredActivities.map((activity, index) => (
                    <tr
                      key={`${activity.created_at}-${index}`}
                      className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedAction(activity)}
                    >
                      <td className="py-4 px-4 text-sm text-muted-foreground whitespace-nowrap">
                        {new Date(activity.created_at).toLocaleString()}
                      </td>
                      <td className="py-4 px-4">
                        <div>
                          <p className="text-sm text-foreground">
                            {activity.user.email}
                          </p>
                          <p className="text-xs text-muted-foreground capitalize">
                            {activity.user.role}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-sm text-foreground capitalize">
                          {activity.topic}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium text-foreground capitalize">
                          {activity.action}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <StatusBadge
                          variant={
                            activity.result === "succeed"
                              ? "success"
                              : activity.result === "failed"
                                ? "destructive"
                                : "muted"
                          }
                        >
                          {activity.result}
                        </StatusBadge>
                      </td>
                      <td className="py-4 px-4 text-sm font-mono text-muted-foreground">
                        {activity.user_ip}
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Globe size={14} />
                          {activity.user_ip_country}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                          <Eye size={16} className="text-muted-foreground" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Page {page} {hasMore ? "" : "(last page)"}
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
                onClick={() => setPage((p) => p + 1)}
                disabled={!hasMore || loading}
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
        isOpen={!!selectedAction}
        onClose={() => setSelectedAction(null)}
        title="Activity Details"
        subtitle={`${selectedAction?.topic} - ${selectedAction?.action}`}
      >
        {selectedAction && (
          <div className="space-y-6">
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-sm text-muted-foreground">Action</p>
              <p className="text-lg font-semibold text-foreground capitalize">
                {selectedAction.topic} / {selectedAction.action}
              </p>
              <div className="mt-2">
                <StatusBadge
                  variant={
                    selectedAction.result === "succeed"
                      ? "success"
                      : selectedAction.result === "failed"
                        ? "destructive"
                        : "muted"
                  }
                >
                  {selectedAction.result}
                </StatusBadge>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">User</p>
                <p className="font-medium text-foreground">
                  {selectedAction.user.email}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  {selectedAction.user.role}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">UID</p>
                <p className="font-mono font-medium text-foreground text-sm">
                  {selectedAction.user.uid}
                </p>
                <p className="text-xs text-muted-foreground capitalize">
                  State: {selectedAction.user.state}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Metadata</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Timestamp</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedAction.created_at).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">IP Address</span>
                  <span className="font-mono text-foreground">
                    {selectedAction.user_ip}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Country</span>
                  <span className="text-foreground">
                    {selectedAction.user_ip_country}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Level</span>
                  <span className="text-foreground">
                    {selectedAction.user.level}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">OTP</span>
                  <span className="text-foreground">
                    {selectedAction.user.otp ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">User Agent</h4>
              <p className="text-sm text-muted-foreground p-4 bg-muted/50 rounded-lg break-all">
                {selectedAction.user_agent}
              </p>
            </div>

            {selectedAction.data && (
              <div className="space-y-3">
                <h4 className="font-medium text-foreground">
                  Additional Data
                </h4>
                <pre className="text-sm text-muted-foreground p-4 bg-muted/50 rounded-lg overflow-x-auto">
                  {JSON.stringify(selectedAction.data, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
