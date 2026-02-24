import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  Search,
  Plus,
  Edit,
  Users,
  Check,
  X,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockRoles = [
  {
    id: "ROLE001",
    name: "Super Admin",
    description: "Full access to all platform features and settings",
    users: 2,
    permissions: {
      dashboard: ["read", "write"],
      participants: ["read", "write", "delete"],
      licensing: ["read", "write", "approve", "reject"],
      markets: ["read", "write", "configure"],
      assets: ["read", "write", "delete"],
      compliance: ["read", "write"],
      financials: ["read", "write", "approve"],
      admin: ["read", "write", "delete"],
      audit: ["read"],
    },
    isSystem: true,
    createdAt: "2024-01-01",
  },
  {
    id: "ROLE002",
    name: "Compliance Officer",
    description: "Manage compliance, documents, and risk flags",
    users: 4,
    permissions: {
      dashboard: ["read"],
      participants: ["read"],
      licensing: ["read", "write", "approve", "reject"],
      markets: ["read"],
      assets: ["read"],
      compliance: ["read", "write"],
      financials: ["read"],
      admin: [],
      audit: ["read"],
    },
    isSystem: false,
    createdAt: "2024-01-15",
  },
  {
    id: "ROLE003",
    name: "Market Admin",
    description: "Manage markets, trading pairs, and asset listings",
    users: 3,
    permissions: {
      dashboard: ["read"],
      participants: ["read"],
      licensing: ["read"],
      markets: ["read", "write", "configure"],
      assets: ["read", "write"],
      compliance: ["read"],
      financials: ["read"],
      admin: [],
      audit: ["read"],
    },
    isSystem: false,
    createdAt: "2024-02-01",
  },
  {
    id: "ROLE004",
    name: "Finance Admin",
    description: "Manage fees, settlements, and payouts",
    users: 2,
    permissions: {
      dashboard: ["read"],
      participants: ["read"],
      licensing: [],
      markets: ["read"],
      assets: ["read"],
      compliance: [],
      financials: ["read", "write", "approve"],
      admin: [],
      audit: ["read"],
    },
    isSystem: false,
    createdAt: "2024-03-01",
  },
  {
    id: "ROLE005",
    name: "Audit Viewer",
    description: "Read-only access to audit logs and reports",
    users: 5,
    permissions: {
      dashboard: ["read"],
      participants: ["read"],
      licensing: ["read"],
      markets: ["read"],
      assets: ["read"],
      compliance: ["read"],
      financials: ["read"],
      admin: [],
      audit: ["read"],
    },
    isSystem: false,
    createdAt: "2024-04-01",
  },
];

const permissionModules = [
  "dashboard",
  "participants",
  "licensing",
  "markets",
  "assets",
  "compliance",
  "financials",
  "admin",
  "audit",
];
const permissionTypes = [
  "read",
  "write",
  "delete",
  "approve",
  "reject",
  "configure",
];

export default function RolesPermissionsPage() {
  const [selectedRole, setSelectedRole] = useState<
    (typeof mockRoles)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");

  const totalUsers = mockRoles.reduce((sum, r) => sum + r.users, 0);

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
          <span className="text-foreground">Roles & Permissions</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Shield className="text-primary" />
              Roles & Permissions
            </h1>
            <p className="text-muted-foreground mt-1">
              Configure access control and permissions
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Create Role
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Shield size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {mockRoles.length}
                </p>
                <p className="text-sm text-muted-foreground">Total Roles</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Users size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {totalUsers}
                </p>
                <p className="text-sm text-muted-foreground">Users Assigned</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <Shield size={20} className="text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {permissionModules.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Permission Modules
                </p>
              </div>
            </div>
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
            placeholder="Search roles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockRoles.map((role) => (
          <Card
            key={role.id}
            className="hover-lift cursor-pointer"
            onClick={() => setSelectedRole(role)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Shield size={20} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {role.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {role.users} users
                    </p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {role.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  {Object.values(role.permissions).flat().length} permissions
                </span>
                {role.isSystem && (
                  <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs rounded">
                    System
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Permission Matrix */}
      <Card>
        <CardHeader>
          <CardTitle>Permission Matrix</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Module
                  </th>
                  {mockRoles.map((role) => (
                    <th
                      key={role.id}
                      className="text-center py-3 px-2 font-medium text-muted-foreground min-w-[100px]"
                    >
                      {role.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {permissionModules.map((module) => (
                  <tr
                    key={module}
                    className="border-b border-border last:border-0"
                  >
                    <td className="py-3 px-4 font-medium text-foreground capitalize">
                      {module}
                    </td>
                    {mockRoles.map((role) => {
                      const perms =
                        role.permissions[
                          module as keyof typeof role.permissions
                        ] || [];
                      return (
                        <td key={role.id} className="py-3 px-2 text-center">
                          <div className="flex flex-wrap justify-center gap-1">
                            {perms.length > 0 ? (
                              perms.slice(0, 2).map((p) => (
                                <span
                                  key={p}
                                  className="px-1.5 py-0.5 bg-success/10 text-success text-xs rounded"
                                >
                                  {p[0].toUpperCase()}
                                </span>
                              ))
                            ) : (
                              <X size={14} className="text-muted-foreground" />
                            )}
                            {perms.length > 2 && (
                              <span className="text-xs text-muted-foreground">
                                +{perms.length - 2}
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Side Drawer */}
      <SideDrawer
        isOpen={!!selectedRole}
        onClose={() => setSelectedRole(null)}
        title="Role Details"
        subtitle={`${selectedRole?.users} users assigned`}
      >
        {selectedRole && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {selectedRole.name}
                </h3>
                <p className="text-muted-foreground">
                  {selectedRole.description}
                </p>
              </div>
            </div>

            {!selectedRole.isSystem && (
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Edit size={16} /> Edit Role
              </button>
            )}

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">
                Permissions by Module
              </h4>
              <div className="space-y-2">
                {permissionModules.map((module) => {
                  const perms =
                    selectedRole.permissions[
                      module as keyof typeof selectedRole.permissions
                    ] || [];
                  return (
                    <div key={module} className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-foreground capitalize">
                          {module}
                        </span>
                        {perms.length > 0 ? (
                          <Check size={16} className="text-success" />
                        ) : (
                          <X size={16} className="text-muted-foreground" />
                        )}
                      </div>
                      {perms.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {perms.map((p) => (
                            <span
                              key={p}
                              className="px-2 py-0.5 bg-success/10 text-success text-xs rounded capitalize"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-border">
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Created</span>
                <span className="font-medium text-foreground">
                  {new Date(selectedRole.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Type</span>
                <span className="font-medium text-foreground">
                  {selectedRole.isSystem ? "System Role" : "Custom Role"}
                </span>
              </div>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
