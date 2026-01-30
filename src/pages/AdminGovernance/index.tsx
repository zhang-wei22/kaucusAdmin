import { Link } from "react-router-dom";
import { Users, Shield, Settings, Key, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";

const adminUsers = [
  {
    id: 1,
    name: "John Adeyemi",
    email: "john@Kaucus.com",
    role: "Super Admin",
    status: "active",
    lastLogin: "2025-01-29",
  },
  {
    id: 2,
    name: "Sarah Okonkwo",
    email: "sarah@Kaucus.com",
    role: "Compliance Officer",
    status: "active",
    lastLogin: "2025-01-29",
  },
  {
    id: 3,
    name: "Michael Chen",
    email: "michael@Kaucus.com",
    role: "Market Admin",
    status: "active",
    lastLogin: "2025-01-28",
  },
  {
    id: 4,
    name: "Amina Hassan",
    email: "amina@Kaucus.com",
    role: "Licensing Admin",
    status: "inactive",
    lastLogin: "2025-01-15",
  },
];

const roles = [
  {
    id: 1,
    name: "Super Admin",
    users: 2,
    permissions: "Full access to all platform features",
  },
  {
    id: 2,
    name: "Compliance Officer",
    users: 4,
    permissions: "License review, document verification, risk management",
  },
  {
    id: 3,
    name: "Market Admin",
    users: 3,
    permissions: "Market configuration, asset management",
  },
  {
    id: 4,
    name: "Licensing Admin",
    users: 2,
    permissions: "License applications, entity onboarding",
  },
  {
    id: 5,
    name: "Audit Viewer",
    users: 5,
    permissions: "Read-only access to audit logs and reports",
  },
];

export default function AdminGovernancePage() {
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
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Users className="text-primary" />
              Admin & Governance
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage admin users, roles, and system policies
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Admin User
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          "Admin Users",
          "Roles & Permissions",
          "Approval Policies",
          "System Controls",
        ].map((tab) => (
          <button
            key={tab}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Admin Users */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users size={18} />
              Admin Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Role
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Last Login
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-foreground">
                            {user.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        {user.role}
                      </td>
                      <td className="py-4 px-4">
                        <StatusBadge
                          variant={
                            user.status === "active" ? "success" : "muted"
                          }
                          dot
                        >
                          {user.status}
                        </StatusBadge>
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        {new Date(user.lastLogin).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent rounded-lg">
                  <Users size={18} className="text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Admins</p>
                  <p className="text-xl font-semibold text-foreground">
                    {adminUsers.length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent rounded-lg">
                  <Shield size={18} className="text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Roles Defined</p>
                  <p className="text-xl font-semibold text-foreground">
                    {roles.length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent rounded-lg">
                  <Key size={18} className="text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Active Sessions
                  </p>
                  <p className="text-xl font-semibold text-foreground">3</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Roles */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield size={18} />
            Roles & Permissions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((role) => (
              <div
                key={role.id}
                className="p-4 bg-muted/50 rounded-lg space-y-2 hover:bg-muted transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-foreground">{role.name}</h3>
                  <span className="text-xs text-muted-foreground">
                    {role.users} users
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {role.permissions}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
