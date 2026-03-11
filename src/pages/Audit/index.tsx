import { Link } from "react-router-dom";
import {
  ScrollText,
  Search,
  Filter,
  User,
  FileCheck,
  FileText,
  Server,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockAuditLogs } from "@/lib/mock-data";

const auditCategories = [
  { id: "user-actions", label: "User Actions", icon: User, count: 155 },
  { id: "admin-actions", label: "Admin Actions", icon: User, count: 156 },
  {
    id: "license-decisions",
    label: "License Decisions",
    icon: FileCheck,
    count: 89,
  },
  {
    id: "document-access",
    label: "Document Access",
    icon: FileText,
    count: 432,
  },
  { id: "system-events", label: "System Events", icon: Server, count: 1247 },
  { id: "metrics", label: "Metrics", icon: Server, count: 20 },
];

export default function AuditPage() {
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
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <ScrollText className="text-primary" />
            Audit & Logs
          </h1>
          <p className="text-muted-foreground mt-1">
            Track all system activity and administrative actions
          </p>
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {auditCategories.map((category) => (
          <Link
            key={category.id}
            to={`/audit/${category.id}`}
            className="block"
          >
            <Card className="hover-lift cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent rounded-lg">
                    <category.icon
                      size={18}
                      className="text-accent-foreground"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {category.label}
                    </p>
                    <p className="text-xl font-semibold text-foreground">
                      {category.count}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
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
            placeholder="Search audit logs..."
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Audit Log Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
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
                    Action
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actor
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Target
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Details
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    IP Address
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockAuditLogs.map((log) => (
                  <tr
                    key={log.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4 text-sm text-muted-foreground whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-foreground">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm">
                      <div>
                        <p className="text-foreground">{log.actor}</p>
                        <p className="text-xs text-muted-foreground">
                          {log.actorRole}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm">
                      <div>
                        <p className="text-foreground">{log.target}</p>
                        <p className="text-xs text-muted-foreground">
                          {log.targetType}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground max-w-xs truncate">
                      {log.details}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground font-mono">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
