import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Filter,
  Download,
  Eye,
  User,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockDocumentAccess = [
  {
    id: "DA001",
    document: "Business Registration Certificate",
    documentType: "Legal",
    entity: "Meridian Capital Partners",
    accessedBy: "Sarah Okonkwo",
    accessedByRole: "Compliance Officer",
    action: "viewed",
    timestamp: "2025-01-29T14:32:15Z",
    ipAddress: "192.168.1.100",
    duration: "2m 34s",
  },
  {
    id: "DA002",
    document: "Financial Audit Report 2024",
    documentType: "Financial",
    entity: "Atlas Issuing House",
    accessedBy: "David Osei",
    accessedByRole: "Finance Admin",
    action: "downloaded",
    timestamp: "2025-01-29T11:20:00Z",
    ipAddress: "192.168.1.75",
    duration: "5s",
  },
  {
    id: "DA003",
    document: "Trading License",
    documentType: "Regulatory",
    entity: "Nile Market Makers",
    accessedBy: "Sarah Okonkwo",
    accessedByRole: "Compliance Officer",
    action: "viewed",
    timestamp: "2025-01-28T16:45:30Z",
    ipAddress: "192.168.1.100",
    duration: "1m 15s",
  },
  {
    id: "DA004",
    document: "AML Policy Document",
    documentType: "Compliance",
    entity: "Gold Coast Trading",
    accessedBy: "John Adeyemi",
    accessedByRole: "Super Admin",
    action: "downloaded",
    timestamp: "2025-01-28T10:15:00Z",
    ipAddress: "192.168.1.50",
    duration: "3s",
  },
  {
    id: "DA005",
    document: "Board Resolution",
    documentType: "Corporate",
    entity: "Sahara Securities Ltd",
    accessedBy: "Grace Muthoni",
    accessedByRole: "Audit Viewer",
    action: "viewed",
    timestamp: "2025-01-27T14:30:00Z",
    ipAddress: "192.168.1.90",
    duration: "4m 12s",
  },
  {
    id: "DA006",
    document: "Insurance Certificate",
    documentType: "Insurance",
    entity: "Zambezi Dealers",
    accessedBy: "Sarah Okonkwo",
    accessedByRole: "Compliance Officer",
    action: "verified",
    timestamp: "2025-01-27T11:00:00Z",
    ipAddress: "192.168.1.100",
    duration: "8m 45s",
  },
];

export default function DocumentAccessPage() {
  const [selectedAccess, setSelectedAccess] = useState<
    (typeof mockDocumentAccess)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");

  const stats = {
    total: mockDocumentAccess.length,
    viewed: mockDocumentAccess.filter((d) => d.action === "viewed").length,
    downloaded: mockDocumentAccess.filter((d) => d.action === "downloaded")
      .length,
    verified: mockDocumentAccess.filter((d) => d.action === "verified").length,
  };

  const getActionVariant = (action: string) => {
    switch (action) {
      case "viewed":
        return "primary";
      case "downloaded":
        return "warning";
      case "verified":
        return "success";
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
          <span className="text-foreground">Audit & Logs</span>
          <span>/</span>
          <span className="text-foreground">Document Access</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <FileText className="text-primary" />
              Document Access
            </h1>
            <p className="text-muted-foreground mt-1">
              Track who accessed compliance documents
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
            <Download size={16} />
            Export Logs
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Access</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {stats.total}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Viewed</p>
            <p className="text-2xl font-semibold text-primary mt-1">
              {stats.viewed}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Downloaded</p>
            <p className="text-2xl font-semibold text-warning mt-1">
              {stats.downloaded}
            </p>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Verified</p>
            <p className="text-2xl font-semibold text-success mt-1">
              {stats.verified}
            </p>
          </CardContent>
        </Card>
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
            placeholder="Search documents, users..."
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
          <CardTitle>Access Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Document
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Entity
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Accessed By
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Action
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Timestamp
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Duration
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockDocumentAccess.map((access) => (
                  <tr
                    key={access.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedAccess(access)}
                  >
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-foreground">
                          {access.document}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {access.documentType}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {access.entity}
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm text-foreground">
                          {access.accessedBy}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {access.accessedByRole}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge variant={getActionVariant(access.action)}>
                        {access.action}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(access.timestamp).toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {access.duration}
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
        isOpen={!!selectedAccess}
        onClose={() => setSelectedAccess(null)}
        title="Access Details"
        subtitle={selectedAccess?.documentType}
      >
        {selectedAccess && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {selectedAccess.document}
                </h3>
                <p className="text-muted-foreground">{selectedAccess.entity}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <User size={14} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    Accessed By
                  </span>
                </div>
                <p className="font-medium text-foreground">
                  {selectedAccess.accessedBy}
                </p>
                <p className="text-xs text-muted-foreground">
                  {selectedAccess.accessedByRole}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Eye size={14} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Action</span>
                </div>
                <StatusBadge variant={getActionVariant(selectedAccess.action)}>
                  {selectedAccess.action}
                </StatusBadge>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Access Details</h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Document Type</span>
                  <span className="font-medium text-foreground">
                    {selectedAccess.documentType}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Timestamp</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedAccess.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium text-foreground">
                    {selectedAccess.duration}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">IP Address</span>
                  <span className="font-mono text-foreground">
                    {selectedAccess.ipAddress}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
