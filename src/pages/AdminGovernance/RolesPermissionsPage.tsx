/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Shield,
  Search,
  Plus,
  Check,
  X,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SideDrawer } from "@/components/ui/side-drawer";
import { ROLES_PERMISSIONS } from "@/features/permissions/lib/RolesPermissionApi";
import { Permission } from "@/features/permissions/lib/RolesPermission.types";
import CreatePermissionModal from "@/features/permissions/ui/CreatePermissionModal";

export default function RolesPermissionsPage() {
  const [selectedPermission, setSelectedPermission] =
    useState<Permission | null>(null);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 100;
  const [canLoadMore, setCanLoadMore] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    const fetchPermissions = async () => {
      setIsLoading(true);
      try {
        const data = await ROLES_PERMISSIONS({
          page: currentPage,
          limit: itemsPerPage,
        });

        setPermissions(data || []);
        // If we got fewer items than the limit, we're on the last page
        setCanLoadMore((data?.length || 0) >= itemsPerPage);
      } catch (error) {
        setPermissions([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPermissions();
  }, [currentPage]);

  const handleCreateSuccess = async () => {
    // Refresh permissions list
    setCurrentPage(1);
    const data = await ROLES_PERMISSIONS({
      page: 1,
      limit: itemsPerPage,
    });
    setPermissions(data || []);
  };

  const filteredPermissions = searchTerm
    ? permissions.filter(
        (p) =>
          p.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.action.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : permissions;

  const getActionColor = (action: string) => {
    switch (action) {
      case "ACCEPT":
        return "bg-success/10 text-success";
      case "AUDIT":
        return "bg-warning/10 text-warning";
      case "DROP":
        return "bg-destructive/10 text-destructive";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      superadmin: "bg-primary/10 text-primary",
      admin: "bg-blue-500/10 text-blue-500",
      broker: "bg-green-500/10 text-green-500",
      accountant: "bg-purple-500/10 text-purple-500",
      compliance: "bg-orange-500/10 text-orange-500",
      technical: "bg-cyan-500/10 text-cyan-500",
      support: "bg-pink-500/10 text-pink-500",
      trader: "bg-indigo-500/10 text-indigo-500",
      member: "bg-slate-500/10 text-slate-500",
    };
    return colors[role] || "bg-muted text-muted-foreground";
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
          <span className="text-foreground">Roles & Permissions</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Shield className="text-primary" />
              Roles & Permissions
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage API access control and role-based permissions
            </p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus size={16} />
            Create Permission
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Shield size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {permissions.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Total Permissions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Check size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {permissions.filter((p) => p.action === "ACCEPT").length}
                </p>
                <p className="text-sm text-muted-foreground">Accepted</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Shield size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {permissions.filter((p) => p.action === "AUDIT").length}
                </p>
                <p className="text-sm text-muted-foreground">Audited</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-destructive/10">
                <X size={20} className="text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {permissions.filter((p) => p.action === "DROP").length}
                </p>
                <p className="text-sm text-muted-foreground">Dropped</p>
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
            placeholder="Search by role, path, or action..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
      </div>

      {/* Permissions Table */}
      <Card>
        <CardHeader>
          <CardTitle>API Access Control</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredPermissions.length === 0 ? (
            <div className="text-center py-12">
              <Shield
                size={48}
                className="mx-auto text-muted-foreground mb-4"
              />
              <p className="text-muted-foreground">No permissions found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      ID
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Role
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Action
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Verb
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Path
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Topic
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Created At
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                      Updated At
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-muted-foreground">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPermissions.map((permission) => (
                    <tr
                      key={permission.id}
                      className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                    >
                      <td className="py-3 px-4 text-foreground font-medium">
                        {permission.id}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${getRoleColor(
                            permission.role,
                          )}`}
                        >
                          {permission.role}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${getActionColor(
                            permission.action,
                          )}`}
                        >
                          {permission.action}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-foreground">
                        {permission.verb}
                      </td>
                      <td className="py-3 px-4 text-foreground text-xs">
                        {permission.path}
                      </td>
                      <td className="py-3 px-4 text-foreground">
                        {permission.topic || (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-foreground text-xs">
                        {new Date(permission.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-foreground text-xs">
                        {new Date(permission.updated_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => setSelectedPermission(permission)}
                          className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {!isLoading && filteredPermissions.length > 0 && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="text-sm text-muted-foreground">
                Page {currentPage} • Showing {permissions.length} items
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 hover:bg-muted rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setCurrentPage((p) => p + 1)}
                  disabled={!canLoadMore}
                  className="p-2 hover:bg-muted rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Permission Details Drawer */}
      <SideDrawer
        isOpen={!!selectedPermission}
        onClose={() => setSelectedPermission(null)}
        title="Permission Details"
      >
        {selectedPermission && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <span className="text-muted-foreground text-sm">ID</span>
                <p className="font-medium text-foreground">
                  {selectedPermission.id}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground text-sm">Role</span>
                <p className="font-medium text-foreground">
                  {selectedPermission.role}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground text-sm">Action</span>
                <p>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${getActionColor(
                      selectedPermission.action,
                    )}`}
                  >
                    {selectedPermission.action}
                  </span>
                </p>
              </div>
              <div>
                <span className="text-muted-foreground text-sm">Verb</span>
                <p className="font-medium text-foreground">
                  {selectedPermission.verb}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground text-sm">Path</span>
                <p className="font-medium text-foreground break-all">
                  {selectedPermission.path}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground text-sm">Topic</span>
                <p className="font-medium text-foreground">
                  {selectedPermission.topic || "—"}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground text-sm">Created</span>
                <p className="font-medium text-foreground">
                  {new Date(selectedPermission.created_at).toLocaleString()}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground text-sm">Updated</span>
                <p className="font-medium text-foreground">
                  {new Date(selectedPermission.updated_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        )}
      </SideDrawer>

      {/* Create Permission Modal */}
      <CreatePermissionModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
}
