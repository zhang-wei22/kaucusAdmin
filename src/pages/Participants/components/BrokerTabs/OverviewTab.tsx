import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import type { Participant, ChartDataPoint } from "@/lib/mock-data";
import type { BrokerInstitution } from "@/features/brokerDetail";

interface OverviewTabProps {
  broker: Participant | BrokerInstitution;
  signupData: ChartDataPoint[];
  mockAnalyticsData: {
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
    totalDeposits: number;
    totalWithdrawals: number;
  };
}

export function OverviewTab({
  broker,
  signupData,
  mockAnalyticsData,
}: OverviewTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-muted-foreground" />
            <span className="text-sm">
              {"contactEmail" in (broker || {})
                ? (broker as Participant).contactEmail
                : (broker as BrokerInstitution).contact_information
                    .contact_email || "N/A"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={18} className="text-muted-foreground" />
            <span className="text-sm">
              {"contactPhone" in (broker || {})
                ? (broker as Participant).contactPhone
                : (broker as BrokerInstitution).contact_information
                    .contact_phone || "N/A"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={18} className="text-muted-foreground" />
            <span className="text-sm">
              {(broker as BrokerInstitution).contact_information.address ||
                "N/A"}
            </span>
          </div>
          {(("website" in (broker || {}) && (broker as Participant).website) ||
            ("website" in (broker || {}) &&
              (broker as BrokerInstitution).contact_information.website)) && (
            <div className="flex items-center gap-3">
              <Globe size={18} className="text-muted-foreground" />
              <a
                href={(broker as BrokerInstitution).contact_information.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1"
              >
                {(broker as BrokerInstitution).contact_information.website}
                <ExternalLink size={12} />
              </a>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Platform Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Platform Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Subdomain</span>
            <a
              href={(broker as BrokerInstitution).platform_details.subdomain}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
            >
              {(broker as BrokerInstitution).platform_details.subdomain}
              <ExternalLink size={12} />
            </a>
          </div>
          {"registrationDate" in (broker || {}) && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Registration Date
              </span>
              <span className="text-sm font-medium">
                {new Date(
                  (broker as Participant).registrationDate,
                ).toLocaleDateString()}
              </span>
            </div>
          )}
          {"lastActivity" in (broker || {}) && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Last Activity
              </span>
              <span className="text-sm font-medium">
                {new Date(
                  (broker as Participant).lastActivity,
                ).toLocaleDateString()}
              </span>
            </div>
          )}
          {"documentsVerified" in (broker || {}) && (
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Documents</span>
              <span className="text-sm font-medium">
                {(broker as Participant).documentsVerified}/
                {(broker as Participant).documentsSubmitted} verified
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-success/5 rounded-lg border border-success/20">
              <p className="text-sm text-muted-foreground">Active Users</p>
              <p className="text-xl font-bold text-foreground mt-1">
                {mockAnalyticsData.activeUsers.toLocaleString()}
              </p>
              <p className="text-xs text-success mt-1">
                {((mockAnalyticsData.activeUsers / 15420) * 100).toFixed(1)}% of
                total
              </p>
            </div>
            <div className="p-4 bg-warning/5 rounded-lg border border-warning/20">
              <p className="text-sm text-muted-foreground">Inactive Users</p>
              <p className="text-xl font-bold text-foreground mt-1">
                {mockAnalyticsData.inactiveUsers.toLocaleString()}
              </p>
              <p className="text-xs text-warning mt-1">
                {((mockAnalyticsData.inactiveUsers / 15420) * 100).toFixed(1)}%
                of total
              </p>
            </div>
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <p className="text-sm text-muted-foreground">Total Deposits</p>
              <p className="text-xl font-bold text-foreground mt-1">
                ${(mockAnalyticsData.totalDeposits / 1000000).toFixed(2)}M
              </p>
            </div>
            <div className="p-4 bg-accent rounded-lg border border-border">
              <p className="text-sm text-muted-foreground">Total Withdrawals</p>
              <p className="text-xl font-bold text-foreground mt-1">
                ${(mockAnalyticsData.totalWithdrawals / 1000000).toFixed(2)}M
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Signup Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <BarChart3 size={20} />
            User Signups (Last 10 Days)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={signupData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }
                  className="text-muted-foreground text-xs"
                />
                <YAxis className="text-muted-foreground text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary) / 0.2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
