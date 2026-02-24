import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Search,
  Plus,
  Shield,
  Mail,
  Key,
  MoreHorizontal,
  Edit,
  Trash2,
  Lock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockAdminUsers = [
  {
    id: "ADM001",
    name: "John Adeyemi",
    email: "john@kaucus.com",
    role: "Super Admin",
    department: "Administration",
    status: "active",
    lastLogin: "2025-01-29T10:30:00Z",
    createdAt: "2024-01-15",
    mfaEnabled: true,
    permissions: ["all"],
  },
  {
    id: "ADM002",
    name: "Sarah Okonkwo",
    email: "sarah@kaucus.com",
    role: "Compliance Officer",
    department: "Compliance",
    status: "active",
    lastLogin: "2025-01-29T09:15:00Z",
    createdAt: "2024-03-20",
    mfaEnabled: true,
    permissions: ["compliance.read", "compliance.write", "documents.read"],
  },
  {
    id: "ADM003",
    name: "Michael Chen",
    email: "michael@kaucus.com",
    role: "Market Admin",
    department: "Markets",
    status: "active",
    lastLogin: "2025-01-28T16:45:00Z",
    createdAt: "2024-06-10",
    mfaEnabled: true,
    permissions: ["markets.read", "markets.write", "assets.read"],
  },
  {
    id: "ADM004",
    name: "Amina Hassan",
    email: "amina@kaucus.com",
    role: "Licensing Admin",
    department: "Licensing",
    status: "inactive",
    lastLogin: "2025-01-15T11:00:00Z",
    createdAt: "2024-08-05",
    mfaEnabled: false,
    permissions: ["licensing.read", "licensing.write"],
  },
  {
    id: "ADM005",
    name: "David Osei",
    email: "david@kaucus.com",
    role: "Finance Admin",
    department: "Finance",
    status: "active",
    lastLogin: "2025-01-29T08:00:00Z",
    createdAt: "2024-04-12",
    mfaEnabled: true,
    permissions: ["financials.read", "financials.write", "payouts.approve"],
  },
  {
    id: "ADM006",
    name: "Grace Muthoni",
    email: "grace@kaucus.com",
    role: "Audit Viewer",
    department: "Audit",
    status: "active",
    lastLogin: "2025-01-27T14:30:00Z",
    createdAt: "2024-09-01",
    mfaEnabled: true,
    permissions: ["audit.read"],
  },
];

export default function AdminUsersPage() {
  const [selectedUser, setSelectedUser] = useState<
    (typeof mockAdminUsers)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");

  const stats = {
    total: mockAdminUsers.length,
    active: mockAdminUsers.filter((u) => u.status === "active").length,
    inactive: mockAdminUsers.filter((u) => u.status === "inactive").length,
    mfaEnabled: mockAdminUsers.filter((u) => u.mfaEnabled).length,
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
          <span className="text-foreground">Admin Users</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Users className="text-primary" />
              Admin Users
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage platform administrators
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Add Admin
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Users size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {stats.total}
                </p>
                <p className="text-sm text-muted-foreground">Total Admins</p>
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
                <p className="text-2xl font-semibold text-success">
                  {stats.active}
                </p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-muted">
                <Users size={20} className="text-muted-foreground" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-muted-foreground">
                  {stats.inactive}
                </p>
                <p className="text-sm text-muted-foreground">Inactive</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Shield size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {stats.mfaEnabled}
                </p>
                <p className="text-sm text-muted-foreground">MFA Enabled</p>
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
            placeholder="Search admins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Administrator Accounts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    User
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Role
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Department
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    MFA
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Last Login
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockAdminUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedUser(user)}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-primary font-medium">
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {user.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-foreground">
                      {user.role}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {user.department}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={user.status === "active" ? "success" : "muted"}
                        dot
                      >
                        {user.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      {user.mfaEnabled ? (
                        <Shield size={16} className="text-success" />
                      ) : (
                        <Shield size={16} className="text-muted-foreground" />
                      )}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(user.lastLogin).toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <button
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedUser(user);
                        }}
                      >
                        <MoreHorizontal
                          size={16}
                          className="text-muted-foreground"
                        />
                      </button>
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
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        title="Admin Details"
        subtitle={selectedUser?.role}
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold text-xl">
                  {selectedUser.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {selectedUser.name}
                </h3>
                <p className="text-muted-foreground">{selectedUser.email}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Edit size={16} /> Edit
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <Key size={16} /> Reset Password
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Status</p>
                <StatusBadge
                  variant={
                    selectedUser.status === "active" ? "success" : "muted"
                  }
                  dot
                  className="mt-1"
                >
                  {selectedUser.status}
                </StatusBadge>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">MFA Status</p>
                <div className="flex items-center gap-2 mt-1">
                  <Shield
                    size={16}
                    className={
                      selectedUser.mfaEnabled
                        ? "text-success"
                        : "text-muted-foreground"
                    }
                  />
                  <span className="text-sm font-medium text-foreground">
                    {selectedUser.mfaEnabled ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">
                Account Information
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Role</span>
                  <span className="font-medium text-foreground">
                    {selectedUser.role}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Department</span>
                  <span className="font-medium text-foreground">
                    {selectedUser.department}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Created</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedUser.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Last Login</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedUser.lastLogin).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Permissions</h4>
              <div className="flex flex-wrap gap-2">
                {selectedUser.permissions.map((perm, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                  >
                    {perm}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border space-y-2">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-warning text-warning rounded-lg text-sm font-medium hover:bg-warning/10 transition-colors">
                <Lock size={16} />{" "}
                {selectedUser.status === "active" ? "Deactivate" : "Activate"}{" "}
                Account
              </button>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-destructive text-destructive rounded-lg text-sm font-medium hover:bg-destructive/10 transition-colors">
                <Trash2 size={16} /> Delete Account
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
