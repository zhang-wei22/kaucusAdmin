import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileCheck,
  Search,
  Plus,
  Edit,
  Users,
  CheckCircle,
  Clock,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockPolicies = [
  {
    id: "POL001",
    name: "License Approval",
    description: "Approval workflow for new license applications",
    type: "Approval",
    requiredApprovers: 2,
    approvers: ["Compliance Officer", "Super Admin"],
    triggerConditions: ["New license application submitted"],
    status: "active",
    createdAt: "2024-01-15",
    lastTriggered: "2025-01-28",
  },
  {
    id: "POL002",
    name: "Large Payout Approval",
    description: "Requires approval for payouts exceeding $100,000",
    type: "Financial",
    requiredApprovers: 2,
    approvers: ["Finance Admin", "Super Admin"],
    triggerConditions: ["Payout amount > $100,000"],
    status: "active",
    createdAt: "2024-02-01",
    lastTriggered: "2025-01-25",
  },
  {
    id: "POL003",
    name: "Entity Suspension",
    description: "Workflow for suspending participant entities",
    type: "Compliance",
    requiredApprovers: 3,
    approvers: ["Compliance Officer", "Legal", "Super Admin"],
    triggerConditions: ["Compliance violation", "Risk flag escalation"],
    status: "active",
    createdAt: "2024-03-01",
    lastTriggered: "2025-01-10",
  },
  {
    id: "POL004",
    name: "New Asset Listing",
    description: "Approval process for listing new assets",
    type: "Market",
    requiredApprovers: 2,
    approvers: ["Market Admin", "Compliance Officer"],
    triggerConditions: ["New asset listing request"],
    status: "active",
    createdAt: "2024-04-15",
    lastTriggered: "2025-01-20",
  },
  {
    id: "POL005",
    name: "Admin Account Creation",
    description: "Approval for creating new admin accounts",
    type: "Admin",
    requiredApprovers: 1,
    approvers: ["Super Admin"],
    triggerConditions: ["New admin account request"],
    status: "inactive",
    createdAt: "2024-05-01",
    lastTriggered: null,
  },
];

export default function ApprovalPoliciesPage() {
  const [selectedPolicy, setSelectedPolicy] = useState<
    (typeof mockPolicies)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");

  const stats = {
    total: mockPolicies.length,
    active: mockPolicies.filter((p) => p.status === "active").length,
    inactive: mockPolicies.filter((p) => p.status === "inactive").length,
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
          <span className="text-foreground">Approval Policies</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <FileCheck className="text-primary" />
              Approval Policies
            </h1>
            <p className="text-muted-foreground mt-1">
              Configure multi-step approval workflows
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus size={16} />
            Create Policy
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Policies</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.active}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Inactive</p>
            <p className="text-2xl font-semibold text-muted-foreground mt-1">
              {stats.inactive}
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
            placeholder="Search policies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle>Approval Workflows</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Policy
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Approvers
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Required
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Last Triggered
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockPolicies.map((policy) => (
                  <tr
                    key={policy.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedPolicy(policy)}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {policy.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {policy.description}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                        {policy.type}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1">
                        <Users size={14} className="text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {policy.approvers.length}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-foreground">
                      {policy.requiredApprovers} of {policy.approvers.length}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {policy.lastTriggered
                        ? new Date(policy.lastTriggered).toLocaleDateString()
                        : "Never"}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          policy.status === "active" ? "success" : "muted"
                        }
                        dot
                      >
                        {policy.status}
                      </StatusBadge>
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
        isOpen={!!selectedPolicy}
        onClose={() => setSelectedPolicy(null)}
        title="Policy Details"
        subtitle={selectedPolicy?.type}
      >
        {selectedPolicy && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                {selectedPolicy.name}
              </h3>
              <p className="text-muted-foreground mt-1">
                {selectedPolicy.description}
              </p>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Edit size={16} /> Edit Policy
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Required Approvers
                </p>
                <p className="text-2xl font-semibold text-foreground">
                  {selectedPolicy.requiredApprovers}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">Status</p>
                <StatusBadge
                  variant={
                    selectedPolicy.status === "active" ? "success" : "muted"
                  }
                  dot
                  className="mt-1"
                >
                  {selectedPolicy.status}
                </StatusBadge>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Approvers</h4>
              <div className="space-y-2">
                {selectedPolicy.approvers.map((approver, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users size={16} className="text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{approver}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">
                Trigger Conditions
              </h4>
              <div className="space-y-2">
                {selectedPolicy.triggerConditions.map((condition, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <CheckCircle size={16} className="text-success mt-0.5" />
                    <span className="text-sm text-foreground">{condition}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-border">
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Created</span>
                <span className="font-medium text-foreground">
                  {new Date(selectedPolicy.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Last Triggered</span>
                <span className="font-medium text-foreground">
                  {selectedPolicy.lastTriggered
                    ? new Date(
                        selectedPolicy.lastTriggered,
                      ).toLocaleDateString()
                    : "Never"}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-destructive text-destructive rounded-lg text-sm font-medium hover:bg-destructive/10 transition-colors">
                <Trash2 size={16} /> Delete Policy
              </button>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
