import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Search,
  Filter,
  Upload,
  Download,
  Eye,
  Folder,
  File,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";

const mockDocuments = [
  {
    id: "DOC001",
    name: "Business Registration Certificate",
    type: "Registration",
    entity: "Meridian Capital Partners",
    entityType: "Broker",
    uploadedBy: "Sarah Admin",
    uploadedAt: "2025-01-15",
    size: "2.4 MB",
    status: "verified",
    expiryDate: "2027-01-15",
    category: "Legal",
  },
  {
    id: "DOC002",
    name: "Trading License",
    type: "License",
    entity: "Atlas Issuing House",
    entityType: "Issuing House",
    uploadedBy: "John Compliance",
    uploadedAt: "2025-01-10",
    size: "1.8 MB",
    status: "verified",
    expiryDate: "2025-12-31",
    category: "Regulatory",
  },
  {
    id: "DOC003",
    name: "Financial Audit Report 2024",
    type: "Financial",
    entity: "Nile Market Makers",
    entityType: "Market Maker",
    uploadedBy: "Mike Auditor",
    uploadedAt: "2025-01-20",
    size: "5.2 MB",
    status: "pending",
    expiryDate: null,
    category: "Financial",
  },
  {
    id: "DOC004",
    name: "Board Resolution - Capital Increase",
    type: "Corporate",
    entity: "Sahara Securities",
    entityType: "Broker",
    uploadedBy: "Jane Legal",
    uploadedAt: "2025-01-18",
    size: "890 KB",
    status: "verified",
    expiryDate: null,
    category: "Corporate",
  },
  {
    id: "DOC005",
    name: "Anti-Money Laundering Policy",
    type: "Compliance",
    entity: "Gold Coast Trading",
    entityType: "Dealer",
    uploadedBy: "Compliance Team",
    uploadedAt: "2024-12-01",
    size: "1.1 MB",
    status: "expired",
    expiryDate: "2025-01-01",
    category: "Compliance",
  },
  {
    id: "DOC006",
    name: "Insurance Certificate",
    type: "Insurance",
    entity: "Zambezi Dealers",
    entityType: "Dealer",
    uploadedBy: "Risk Team",
    uploadedAt: "2025-01-05",
    size: "780 KB",
    status: "expiring_soon",
    expiryDate: "2025-02-28",
    category: "Insurance",
  },
];

const categories = [
  "All",
  "Legal",
  "Regulatory",
  "Financial",
  "Corporate",
  "Compliance",
  "Insurance",
];

export default function DocumentVaultPage() {
  const [selectedDocument, setSelectedDocument] = useState<
    (typeof mockDocuments)[0] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const stats = {
    total: mockDocuments.length,
    verified: mockDocuments.filter((d) => d.status === "verified").length,
    pending: mockDocuments.filter((d) => d.status === "pending").length,
    expiring: mockDocuments.filter(
      (d) => d.status === "expiring_soon" || d.status === "expired",
    ).length,
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "verified":
        return "success";
      case "pending":
        return "warning";
      case "expiring_soon":
        return "warning";
      case "expired":
        return "destructive";
      case "rejected":
        return "destructive";
      default:
        return "muted";
    }
  };

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.entity.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
          <span className="text-foreground">Document Vault</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <FileText className="text-primary" />
              Document Vault
            </h1>
            <p className="text-muted-foreground mt-1">
              Secure storage for all compliance documents
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Upload size={16} />
            Upload Document
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Folder size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {stats.total}
                </p>
                <p className="text-sm text-muted-foreground">Total Documents</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <CheckCircle size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-success">
                  {stats.verified}
                </p>
                <p className="text-sm text-muted-foreground">Verified</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Clock size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-warning">
                  {stats.pending}
                </p>
                <p className="text-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-destructive/10">
                <AlertTriangle size={20} className="text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-destructive">
                  {stats.expiring}
                </p>
                <p className="text-sm text-muted-foreground">
                  Expiring/Expired
                </p>
              </div>
            </div>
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
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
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
      </div>

      {/* Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Documents</CardTitle>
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
                    Category
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Uploaded
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Expiry
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.map((doc) => (
                  <tr
                    key={doc.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedDocument(doc)}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-muted rounded-lg">
                          <File size={16} className="text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {doc.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {doc.size}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm text-foreground">{doc.entity}</p>
                        <p className="text-xs text-muted-foreground">
                          {doc.entityType}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {doc.category}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {new Date(doc.uploadedAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">
                      {doc.expiryDate
                        ? new Date(doc.expiryDate).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge variant={getStatusVariant(doc.status)} dot>
                        {doc.status.replace("_", " ")}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <Eye size={16} className="text-muted-foreground" />
                        </button>
                        <button
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <Download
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
        isOpen={!!selectedDocument}
        onClose={() => setSelectedDocument(null)}
        title="Document Details"
        subtitle={selectedDocument?.type}
      >
        {selectedDocument && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText size={32} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {selectedDocument.name}
                </h3>
                <p className="text-muted-foreground">
                  {selectedDocument.entity}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Eye size={16} /> Preview
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                <Download size={16} /> Download
              </button>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-foreground">
                Document Information
              </h4>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium text-foreground">
                    {selectedDocument.type}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium text-foreground">
                    {selectedDocument.category}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Size</span>
                  <span className="font-medium text-foreground">
                    {selectedDocument.size}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Uploaded By</span>
                  <span className="font-medium text-foreground">
                    {selectedDocument.uploadedBy}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Upload Date</span>
                  <span className="font-medium text-foreground">
                    {new Date(selectedDocument.uploadedAt).toLocaleDateString()}
                  </span>
                </div>
                {selectedDocument.expiryDate && (
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Expiry Date</span>
                    <span className="font-medium text-foreground">
                      {new Date(
                        selectedDocument.expiryDate,
                      ).toLocaleDateString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Status</span>
                  <StatusBadge
                    variant={getStatusVariant(selectedDocument.status)}
                    dot
                  >
                    {selectedDocument.status.replace("_", " ")}
                  </StatusBadge>
                </div>
              </div>
            </div>

            {selectedDocument.status === "pending" && (
              <div className="flex gap-2 pt-4 border-t border-border">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-success text-success-foreground rounded-lg text-sm font-medium hover:bg-success/90 transition-colors">
                  <CheckCircle size={16} /> Verify
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-destructive text-destructive rounded-lg text-sm font-medium hover:bg-destructive/10 transition-colors">
                  <AlertTriangle size={16} /> Reject
                </button>
              </div>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
