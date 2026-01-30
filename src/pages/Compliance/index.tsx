import { Link } from "react-router-dom";
import {
  ShieldCheck,
  AlertTriangle,
  FileText,
  Clock,
  MapPin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import { mockComplianceAlerts } from "@/lib/mock-data";

const expiringLicenses = [
  {
    id: 1,
    entity: "Meridian Capital Partners",
    daysLeft: 30,
    jurisdiction: "Nigeria",
  },
  {
    id: 2,
    entity: "Sahara Securities Ltd",
    daysLeft: 45,
    jurisdiction: "Kenya",
  },
  {
    id: 3,
    entity: "Atlas Issuing House",
    daysLeft: 60,
    jurisdiction: "South Africa",
  },
];

const jurisdictionRules = [
  { id: 1, jurisdiction: "Nigeria", entities: 45, lastUpdated: "2025-01-15" },
  { id: 2, jurisdiction: "Kenya", entities: 23, lastUpdated: "2025-01-10" },
  {
    id: 3,
    jurisdiction: "South Africa",
    entities: 18,
    lastUpdated: "2025-01-20",
  },
  { id: 4, jurisdiction: "Egypt", entities: 12, lastUpdated: "2025-01-18" },
];

export default function CompliancePage() {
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
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <ShieldCheck className="text-primary" />
            Compliance & Risk
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor compliance status, expiring licenses, and risk indicators
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Active Alerts",
            value: mockComplianceAlerts.length,
            variant: "destructive",
          },
          {
            label: "Expiring Soon",
            value: expiringLicenses.length,
            variant: "warning",
          },
          {
            label: "Jurisdictions",
            value: jurisdictionRules.length,
            variant: "primary",
          },
          { label: "Documents", value: 847, variant: "muted" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-semibold text-foreground mt-1">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle size={18} />
              Active Risk Flags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockComplianceAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg"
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
                  <div className="flex-1">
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
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Expiring Licenses */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock size={18} />
              Expiring Licenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {expiringLicenses.map((license) => (
                <div
                  key={license.id}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {license.entity}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {license.jurisdiction}
                    </p>
                  </div>
                  <StatusBadge
                    variant={
                      license.daysLeft <= 30
                        ? "destructive"
                        : license.daysLeft <= 45
                          ? "warning"
                          : "muted"
                    }
                  >
                    {license.daysLeft} days left
                  </StatusBadge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Document Vault */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText size={18} />
              Document Vault
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <FileText
                className="mx-auto text-muted-foreground mb-4"
                size={48}
              />
              <p className="text-muted-foreground">
                Document management coming soon
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                847 documents stored securely
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Jurisdiction Rules */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin size={18} />
              Jurisdiction Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {jurisdictionRules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {rule.jurisdiction}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {rule.entities} registered entities
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Updated: {new Date(rule.lastUpdated).toLocaleDateString()}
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
