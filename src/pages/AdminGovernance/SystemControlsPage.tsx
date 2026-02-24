import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Settings,
  ToggleLeft,
  ToggleRight,
  AlertTriangle,
  Clock,
  CheckCircle,
  Shield,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";

interface SystemControl {
  id: string;
  name: string;
  description: string;
  category: string;
  enabled: boolean;
  lastChanged: string;
  changedBy: string;
  impact: "low" | "medium" | "high" | "critical";
}

const mockControls: SystemControl[] = [
  {
    id: "SC001",
    name: "Trading Enabled",
    description: "Master switch for all trading activities",
    category: "Trading",
    enabled: true,
    lastChanged: "2025-01-15",
    changedBy: "John Admin",
    impact: "critical",
  },
  {
    id: "SC002",
    name: "New Registrations",
    description: "Allow new participant registrations",
    category: "Registration",
    enabled: true,
    lastChanged: "2025-01-10",
    changedBy: "Sarah Compliance",
    impact: "high",
  },
  {
    id: "SC003",
    name: "API Access",
    description: "Enable external API access",
    category: "Infrastructure",
    enabled: true,
    lastChanged: "2025-01-20",
    changedBy: "Mike Tech",
    impact: "high",
  },
  {
    id: "SC004",
    name: "Withdrawal Processing",
    description: "Process withdrawal requests",
    category: "Financial",
    enabled: true,
    lastChanged: "2025-01-25",
    changedBy: "David Finance",
    impact: "critical",
  },
  {
    id: "SC005",
    name: "KYC Verification",
    description: "Automated KYC verification system",
    category: "Compliance",
    enabled: true,
    lastChanged: "2025-01-18",
    changedBy: "Sarah Compliance",
    impact: "high",
  },
  {
    id: "SC006",
    name: "Email Notifications",
    description: "System email notifications",
    category: "Communication",
    enabled: true,
    lastChanged: "2025-01-12",
    changedBy: "John Admin",
    impact: "low",
  },
  {
    id: "SC007",
    name: "Maintenance Mode",
    description: "Put platform in maintenance mode",
    category: "System",
    enabled: false,
    lastChanged: "2025-01-05",
    changedBy: "Mike Tech",
    impact: "critical",
  },
  {
    id: "SC008",
    name: "Two-Factor Auth Required",
    description: "Require 2FA for all admin actions",
    category: "Security",
    enabled: true,
    lastChanged: "2024-12-01",
    changedBy: "John Admin",
    impact: "high",
  },
  {
    id: "SC009",
    name: "Audit Logging",
    description: "Log all system activities",
    category: "Security",
    enabled: true,
    lastChanged: "2024-11-15",
    changedBy: "John Admin",
    impact: "high",
  },
  {
    id: "SC010",
    name: "Rate Limiting",
    description: "API rate limiting enforcement",
    category: "Infrastructure",
    enabled: true,
    lastChanged: "2025-01-08",
    changedBy: "Mike Tech",
    impact: "medium",
  },
];

const categories = [
  "All",
  "Trading",
  "Registration",
  "Infrastructure",
  "Financial",
  "Compliance",
  "Communication",
  "System",
  "Security",
];

export default function SystemControlsPage() {
  const [controls, setControls] = useState(mockControls);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [confirmToggle, setConfirmToggle] = useState<string | null>(null);

  const filteredControls =
    selectedCategory === "All"
      ? controls
      : controls.filter((c) => c.category === selectedCategory);

  const handleToggle = (controlId: string) => {
    setControls((prev) =>
      prev.map((c) =>
        c.id === controlId
          ? {
              ...c,
              enabled: !c.enabled,
              lastChanged: new Date().toISOString().split("T")[0],
              changedBy: "Current User",
            }
          : c,
      ),
    );
    setConfirmToggle(null);
  };

  const getImpactVariant = (impact: string) => {
    switch (impact) {
      case "critical":
        return "destructive";
      case "high":
        return "warning";
      case "medium":
        return "primary";
      case "low":
        return "muted";
      default:
        return "muted";
    }
  };

  const stats = {
    total: controls.length,
    enabled: controls.filter((c) => c.enabled).length,
    disabled: controls.filter((c) => !c.enabled).length,
    critical: controls.filter((c) => c.impact === "critical").length,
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
          <span className="text-foreground">Admin & Governance</span>
          <span>/</span>
          <span className="text-foreground">System Controls</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <Settings className="text-primary" />
            System Controls
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage platform-wide feature toggles and emergency controls
          </p>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="p-4 bg-warning/10 border border-warning/30 rounded-lg flex items-start gap-3">
        <AlertTriangle size={20} className="text-warning mt-0.5" />
        <div>
          <p className="font-medium text-foreground">Caution Required</p>
          <p className="text-sm text-muted-foreground">
            Changes to system controls take effect immediately and may impact
            platform operations.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Controls</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Enabled</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.enabled}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Disabled</p>
            <p className="text-2xl font-semibold text-muted-foreground mt-1">
              {stats.disabled}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Critical Controls</p>
            <p className="text-2xl font-semibold text-destructive mt-1">
              {stats.critical}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Controls List */}
      <div className="space-y-4">
        {filteredControls.map((control) => (
          <Card key={control.id} className="hover-lift">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-foreground">
                      {control.name}
                    </h3>
                    <StatusBadge variant={getImpactVariant(control.impact)}>
                      {control.impact}
                    </StatusBadge>
                    <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded">
                      {control.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {control.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      Last changed:{" "}
                      {new Date(control.lastChanged).toLocaleDateString()}
                    </span>
                    <span>by {control.changedBy}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  {confirmToggle === control.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setConfirmToggle(null)}
                        className="px-3 py-1.5 text-sm border border-input rounded-lg hover:bg-muted transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleToggle(control.id)}
                        className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                          control.enabled
                            ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            : "bg-success text-success-foreground hover:bg-success/90"
                        }`}
                      >
                        Confirm {control.enabled ? "Disable" : "Enable"}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() =>
                        control.impact === "critical" ||
                        control.impact === "high"
                          ? setConfirmToggle(control.id)
                          : handleToggle(control.id)
                      }
                      className={`p-2 rounded-lg transition-colors ${
                        control.enabled
                          ? "text-success"
                          : "text-muted-foreground"
                      }`}
                    >
                      {control.enabled ? (
                        <ToggleRight size={32} />
                      ) : (
                        <ToggleLeft size={32} />
                      )}
                    </button>
                  )}
                  <span
                    className={`text-xs font-medium ${control.enabled ? "text-success" : "text-muted-foreground"}`}
                  >
                    {control.enabled ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Emergency Actions */}
      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <Shield size={20} />
            Emergency Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button className="p-4 border border-destructive/30 rounded-lg hover:bg-destructive/5 transition-colors text-left">
              <p className="font-medium text-destructive">
                Emergency Trading Halt
              </p>
              <p className="text-sm text-muted-foreground">
                Immediately stop all trading activities
              </p>
            </button>
            <button className="p-4 border border-destructive/30 rounded-lg hover:bg-destructive/5 transition-colors text-left">
              <p className="font-medium text-destructive">
                Freeze All Withdrawals
              </p>
              <p className="text-sm text-muted-foreground">
                Halt all withdrawal processing
              </p>
            </button>
            <button className="p-4 border border-warning/30 rounded-lg hover:bg-warning/5 transition-colors text-left">
              <p className="font-medium text-warning">
                Enable Maintenance Mode
              </p>
              <p className="text-sm text-muted-foreground">
                Put platform in read-only mode
              </p>
            </button>
            <button className="p-4 border border-warning/30 rounded-lg hover:bg-warning/5 transition-colors text-left">
              <p className="font-medium text-warning">Force Logout All Users</p>
              <p className="text-sm text-muted-foreground">
                Sign out all active sessions
              </p>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
