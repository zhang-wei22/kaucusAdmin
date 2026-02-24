import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Clock,
  Search,
  Filter,
  Bell,
  Mail,
  RefreshCw,
  AlertTriangle,
  Calendar,
  Building2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockExpiringLicenses = [
  {
    id: "LIC001",
    entity: "Meridian Capital Partners",
    entityType: "Broker",
    licenseType: "Securities Broker License",
    jurisdiction: "Nigeria",
    expiryDate: "2025-02-15",
    daysLeft: 15,
    status: "critical",
    renewalStatus: "not_started",
    lastReminder: "2025-01-20",
    contactEmail: "compliance@meridian.ng",
  },
  {
    id: "LIC002",
    entity: "Sahara Securities Ltd",
    entityType: "Broker",
    licenseType: "Capital Market License",
    jurisdiction: "Kenya",
    expiryDate: "2025-03-01",
    daysLeft: 30,
    status: "warning",
    renewalStatus: "in_progress",
    lastReminder: "2025-01-15",
    contactEmail: "legal@saharasec.ke",
  },
  {
    id: "LIC003",
    entity: "Atlas Issuing House",
    entityType: "Issuing House",
    licenseType: "Issuing House Registration",
    jurisdiction: "South Africa",
    expiryDate: "2025-03-31",
    daysLeft: 60,
    status: "upcoming",
    renewalStatus: "not_started",
    lastReminder: null,
    contactEmail: "admin@atlasih.za",
  },
  {
    id: "LIC004",
    entity: "Gold Coast Trading",
    entityType: "Dealer",
    licenseType: "Dealer License",
    jurisdiction: "Ghana",
    expiryDate: "2025-04-15",
    daysLeft: 75,
    status: "upcoming",
    renewalStatus: "submitted",
    lastReminder: "2025-01-10",
    contactEmail: "ops@goldcoast.gh",
  },
  {
    id: "LIC005",
    entity: "Nile Market Makers",
    entityType: "Market Maker",
    licenseType: "Market Making Authorization",
    jurisdiction: "Egypt",
    expiryDate: "2025-01-31",
    daysLeft: 1,
    status: "critical",
    renewalStatus: "pending_approval",
    lastReminder: "2025-01-29",
    contactEmail: "compliance@nilemm.eg",
  },
];

export default function ExpiringLicensesPage() {
  const [selectedLicense, setSelectedLicense] = useState<
    (typeof mockExpiringLicenses)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");

  const stats = {
    total: mockExpiringLicenses.length,
    critical: mockExpiringLicenses.filter((l) => l.status === "critical")
      .length,
    warning: mockExpiringLicenses.filter((l) => l.status === "warning").length,
    upcoming: mockExpiringLicenses.filter((l) => l.status === "upcoming")
      .length,
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "critical":
        return "destructive";
      case "warning":
        return "warning";
      case "upcoming":
        return "primary";
      default:
        return "muted";
    }
  };

  const getRenewalStatusVariant = (status: string) => {
    switch (status) {
      case "submitted":
        return "primary";
      case "in_progress":
        return "warning";
      case "pending_approval":
        return "primary";
      case "approved":
        return "success";
      case "not_started":
        return "muted";
      default:
        return "muted";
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
          <span className="text-foreground">Compliance & Risk</span>
          <span>/</span>
          <span className="text-foreground">Expiring Licenses</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Clock className="text-primary" />
              Expiring Licenses
            </h1>
            <p className="text-muted-foreground mt-1">
              Monitor and manage license renewals
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Bell size={16} />
            Send Bulk Reminders
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Expiring</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-destructive/50">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Critical (≤15 days)</p>
            <p className="text-2xl font-semibold text-destructive mt-1">
              {stats.critical}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift border-warning/50">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">
              Warning (16-45 days)
            </p>
            <p className="text-2xl font-semibold text-warning mt-1">
              {stats.warning}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Upcoming (45+ days)</p>
            <p className="text-2xl font-semibold text-primary mt-1">
              {stats.upcoming}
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
            placeholder="Search entities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>License Renewals</CardTitle>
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
                    Jurisdiction
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Expiry Date
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Days Left
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Renewal Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockExpiringLicenses.map((license) => (
                  <tr
                    key={license.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedLicense(license)}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {license.entity}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {license.entityType}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {license.licenseType}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {license.jurisdiction}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(license.expiryDate).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge variant={getStatusVariant(license.status)}>
                        {license.daysLeft} days
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={getRenewalStatusVariant(license.renewalStatus)}
                      >
                        {license.renewalStatus.replace("_", " ")}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          title="Send Reminder"
                        >
                          <Mail size={16} className="text-muted-foreground" />
                        </button>
                        <button
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          title="Start Renewal"
                        >
                          <RefreshCw
                            size={16}
                            className="text-muted-foreground"
                          />
                        </button>
                      </div>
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
        isOpen={!!selectedLicense}
        onClose={() => setSelectedLicense(null)}
        title="License Details"
        subtitle={selectedLicense?.licenseType}
      >
        {selectedLicense && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {selectedLicense.entity}
                </h3>
                <p className="text-muted-foreground">
                  {selectedLicense.entityType}
                </p>
              </div>
            </div>

            <div
              className={`p-4 rounded-lg ${
                selectedLicense.status === "critical"
                  ? "bg-destructive/10 border border-destructive/30"
                  : selectedLicense.status === "warning"
                    ? "bg-warning/10 border border-warning/30"
                    : "bg-primary/10 border border-primary/30"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle
                  size={16}
                  className={
                    selectedLicense.status === "critical"
                      ? "text-destructive"
                      : selectedLicense.status === "warning"
                        ? "text-warning"
                        : "text-primary"
                  }
                />
                <span className="font-medium text-foreground">
                  {selectedLicense.daysLeft} days until expiry
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                License expires on{" "}
                {new Date(selectedLicense.expiryDate).toLocaleDateString()}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">
                License Information
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">License Type</span>
                  <span className="font-medium text-foreground">
                    {selectedLicense.licenseType}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Jurisdiction</span>
                  <span className="font-medium text-foreground">
                    {selectedLicense.jurisdiction}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Expiry Date</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedLicense.expiryDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Renewal Status</span>
                  <StatusBadge
                    variant={getRenewalStatusVariant(
                      selectedLicense.renewalStatus,
                    )}
                  >
                    {selectedLicense.renewalStatus.replace("_", " ")}
                  </StatusBadge>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Contact Email</span>
                  <span className="font-medium text-foreground text-sm">
                    {selectedLicense.contactEmail}
                  </span>
                </div>
                {selectedLicense.lastReminder && (
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Last Reminder</span>
                    <span className="font-medium text-foreground">
                      {new Date(
                        selectedLicense.lastReminder,
                      ).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-border">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Mail size={16} /> Send Reminder
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <RefreshCw size={16} /> Start Renewal
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
