import ApiClient from "@/exchange/client";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Search,
  Filter,
  ChevronRight,
  Eye,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  ExternalLink,
  Image as ImageIcon,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import { SideDrawer } from "@/components/ui/side-drawer";

// Entity types for companies with multiple licenses
interface EntityLicense {
  id: string;
  licenseType: "broker" | "dealer" | "issuing_house" | "market_maker";
  status: "pending" | "approved" | "rejected";
  submittedDate: string;
  reviewedDate?: string;
  kycDocuments: KycDocument[];
}

interface KycDocument {
  id: string;
  name: string;
  type: "image" | "pdf";
  url: string;
  status: "pending" | "approved" | "rejected";
  uploadedAt: string;
}

interface Entity {
  id: string;
  companyName: string;
  companyId: string;
  email: string;
  phone: string;
  jurisdiction: string;
  registrationDate: string;
  licenses: EntityLicense[];
}

const getLicenseTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    broker: "Broker",
    dealer: "Dealer",
    issuing_house: "Issuing House",
    market_maker: "Market Maker",
  };
  return labels[type] || type;
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "approved":
      return <CheckCircle size={14} className="text-success" />;
    case "rejected":
      return <XCircle size={14} className="text-destructive" />;
    default:
      return <Clock size={14} className="text-warning" />;
  }
};

export default function AllEntitiesPage() {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
  const [selectedLicense, setSelectedLicense] = useState<EntityLicense | null>(
    null,
  );
  const [selectedDoc, setSelectedDoc] = useState<KycDocument | null>(null);
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [statusFilter, setStatusFilter] = useState<
    "all" | "approved" | "pending" | "rejected"
  >("all");

  // Approval modals
  const [showApproveModal, setShowApproveModal] = useState(false);
  // const [docToApprove, setDocToApprove] = useState<KycDocument | null>(null);
  const [licenseToApprove, setLicenseToApprove] = useState<EntityLicense | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await new ApiClient("broker").get("/admin/entities");
        setEntities(res.data.entities);
        // setEntities(mockEntities);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Stats
  const totalLicenses = entities.reduce((acc, e) => acc + e.licenses.length, 0);
  const pendingLicenses = entities.reduce(
    (acc, e) => acc + e.licenses.filter((l) => l.status === "pending").length,
    0,
  );
  const approvedLicenses = entities.reduce(
    (acc, e) => acc + e.licenses.filter((l) => l.status === "approved").length,
    0,
  );

  const handleEntityClick = (entity: Entity) => {
    setSelectedEntity(entity);
    setSelectedLicense(entity.licenses[0] || null);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const filteredEntities = entities.filter((entity) => {
    const matchesSearch =
      entity.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entity.companyId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entity.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all"
        ? true
        : entity.licenses.some((l) => l.status === statusFilter);

    return matchesSearch && matchesStatus;
  });

  const handleDocumentClick = (doc: KycDocument) => {
    if (doc.type === "image") {
      setSelectedDoc(doc);
      setShowImagePreview(true);
    } else {
      // Open PDF in new tab
      window.open(doc.url, "_blank");
    }
  };

  const handleApproveLicense = async () => {
    if (!licenseToApprove) return;

    setIsProcessing(true);

    await new ApiClient("broker").post(`/admin/licenses/${licenseToApprove.id}/approve`);

    setEntities((prev) =>
      prev.map((entity) => ({
        ...entity,
        licenses: entity.licenses.map((l) =>
          l.id === licenseToApprove.id
            ? { ...l, status: "approved" }
            : l
        ),
      }))
    );

    setIsProcessing(false);
    setShowApproveModal(false);
    setLicenseToApprove(null);
  };

  // const handleApproveDoc = async () => {
  //   if (!docToApprove) return;
  //   setIsProcessing(true);
  //   // Simulate API call
  //   await new Promise((resolve) => setTimeout(resolve, 1000));
  //   // Update local state
  //   setEntities((prev) =>
  //     prev.map((entity) => ({
  //       ...entity,
  //       licenses: entity.licenses.map((license) => ({
  //         ...license,
  //         kycDocuments: license.kycDocuments.map((doc) =>
  //           doc.id === docToApprove.id
  //             ? { ...doc, status: "approved" as const }
  //             : doc,
  //         ),
  //       })),
  //     })),
  //   );
  //   setIsProcessing(false);
  //   setShowApproveModal(false);
  //   setDocToApprove(null);
  // };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground">All Entities</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Building2 className="text-primary" />
              All Entities
            </h1>
            <p className="text-muted-foreground mt-1">
              View companies with one or more license applications
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Building2 size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {entities.length}
                </p>
                <p className="text-sm text-muted-foreground">Total Entities</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <FileText size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {totalLicenses}
                </p>
                <p className="text-sm text-muted-foreground">Total Licenses</p>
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
                <p className="text-2xl font-bold text-foreground">
                  {pendingLicenses}
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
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
                <p className="text-2xl font-bold text-foreground">
                  {approvedLicenses}
                </p>
                <p className="text-sm text-muted-foreground">Approved</p>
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
            placeholder="Search by company name, ID, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={statusFilter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("all")}
          >
            <Filter size={16} />
            All
          </Button>

          <Button
            variant={statusFilter === "approved" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("approved")}
          >
            <CheckCircle size={16} />
            Approved
          </Button>
          <Button
            variant={statusFilter === "pending" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("pending")}
          >
            <Clock size={16} />
            Pending
          </Button>
          <Button
            variant={statusFilter === "rejected" ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter("rejected")}
          >
            <XCircle size={16} />
            Rejected
          </Button>
        </div>
      </div>

      {/* Entities Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Entities ({filteredEntities.length})
          </CardTitle>
        </CardHeader>

        <CardContent>
          {filteredEntities.length === 0 ? (
            <div className="text-center py-12">
              <Building2
                className="mx-auto text-muted-foreground mb-4"
                size={48}
              />
              <p className="text-muted-foreground">No entities found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredEntities.map((entity) => (
                <div
                  key={entity.id}
                  onClick={() => handleEntityClick(entity)}
                  className="p-4 border border-border rounded-xl cursor-pointer transition-all hover:border-primary/50 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Building2 size={20} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {entity.companyName}
                        </h3>

                        <p className="text-sm text-muted-foreground">
                          {/* {entity.companyId} •  */}
                          {entity.jurisdiction}
                        </p>
                      </div>
                    </div>
                    <Eye size={18} className="text-muted-foreground" />
                  </div>

                  {/* License Pills */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {entity.licenses.map((license) => (
                      <div
                        key={license.id}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${license.status === "approved"
                          ? "bg-success/10 text-success border-success/20"
                          : license.status === "rejected"
                            ? "bg-destructive/10 text-destructive border-destructive/20"
                            : "bg-warning/10 text-warning border-warning/20"
                          }`}
                      >
                        {getStatusIcon(license.status)}
                        {getLicenseTypeLabel(license.licenseType)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Entity Detail Side Drawer */}
      <SideDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        title={selectedEntity?.companyName || "Entity Details"}
        // subtitle={selectedEntity?.companyId}
        width="xl"
      >
        {selectedEntity && (
          <div className="p-0 space-y-6">
            {/* Company Info */}
            <div className="space-y-3">
              <h3 className="font-medium text-foreground">
                Company Information
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Email</span>
                  <p className="font-medium mt-1">{selectedEntity.email}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Phone</span>
                  <p className="font-medium mt-1">{selectedEntity.phone}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Jurisdiction</span>
                  <p className="font-medium mt-1">
                    {selectedEntity.jurisdiction}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Registered</span>
                  <p className="font-medium mt-1">
                    {selectedEntity.registrationDate}
                  </p>
                </div>
              </div>
            </div>

            {/* License Tabs */}
            <div className="space-y-3">
              <h3 className="font-medium text-foreground">
                Licenses ({selectedEntity.licenses.length})
              </h3>
              <Tabs
                defaultValue={selectedEntity.licenses[0]?.id || ""}
                value={selectedLicense?.id || selectedEntity.licenses[0]?.id}
                onValueChange={(val) => {
                  const license = selectedEntity.licenses.find(
                    (l) => l.id === val,
                  );
                  setSelectedLicense(license || null);
                }}
              >
                <TabsList className="w-full flex flex-wrap gap-1">
                  {selectedEntity.licenses.map((license) => (
                    <TabsTrigger
                      key={license.id}
                      value={license.id}
                      className="text-xs"
                    >
                      {getLicenseTypeLabel(license.licenseType).charAt(0).toUpperCase() + getLicenseTypeLabel(license.licenseType).replace('_', ' ').slice(1).toLowerCase()}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {selectedEntity.licenses.map((license) => (
                  <TabsContent key={license.id} value={license.id}>
                    <div className="space-y-4 pt-4">
                      {/* License Status */}
                      <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <span className="text-sm text-muted-foreground">
                          Status
                        </span>
                        <StatusBadge
                          variant={getStatusVariant(license.status)}
                          dot
                        >
                          {license.status}
                        </StatusBadge>
                      </div>

                      {/* License Dates */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">
                            Submitted
                          </span>
                          <p className="font-medium mt-1">
                            {license.submittedDate}
                          </p>
                        </div>
                        {license.reviewedDate && (
                          <div>
                            <span className="text-muted-foreground">
                              Reviewed
                            </span>
                            <p className="font-medium mt-1">
                              {license.reviewedDate}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* KYC Documents */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-foreground">
                          KYC Documents
                        </h4>
                        {license.kycDocuments.flatMap((doc) => {
                          const files = JSON.parse(doc.url);

                          return files.map((file: any, idx: number) => (
                            <div
                              key={`${doc.id}-${idx}`}
                              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                            >
                              <div className="flex items-center gap-2">
                                {file.fileUrls[0]?.match(/\.(jpg|jpeg|png|webp|gif)$/i) ? (
                                  <ImageIcon size={16} className="text-primary" />
                                ) : (
                                  <FileText size={16} className="text-primary" />
                                )}

                                <div>
                                  <p className="text-sm font-medium">
                                    {file.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {doc.type.toUpperCase()} • {doc.uploadedAt}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <StatusBadge variant={getStatusVariant(doc.status)}>
                                  {doc.status.charAt(0).toUpperCase() + doc.status.slice(1).toLowerCase()}
                                </StatusBadge>

                                <button
                                  onClick={() =>
                                    handleDocumentClick({
                                      ...doc,
                                      url: file.fileUrls[0],
                                    })
                                  }

                                  className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                                  title="View document"
                                >
                                  <ExternalLink size={14} />
                                </button>

                                {/* {doc.status === "pending" && (
                                  <button
                                    onClick={() => {
                                      setDocToApprove(doc);
                                      setShowApproveModal(true);
                                    }}
                                    className="px-2 py-1 bg-success text-success-foreground text-xs rounded-md hover:bg-success/90 transition-colors"
                                  >
                                    Approve
                                  </button>
                                )} */}
                              </div>
                            </div>
                          ));
                        })}

                        {/* {license.status === "pending" && (
                          <div className="flex justify-end gap-2 pt-2">
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => {
                                setLicenseToApprove(license);
                                // setShowRejectModal(true);
                              }}
                            >
                              Reject
                            </Button>

                            <Button
                              size="sm"
                              onClick={() => {
                                setLicenseToApprove(license);
                                setShowApproveModal(true);
                              }}
                            >
                              Approve
                            </Button>
                          </div>
                        )} */}

                      </div>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        )}
      </SideDrawer>

      {/* Image Preview Modal */}
      {showImagePreview && selectedDoc && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => {
                setShowImagePreview(false);
                setSelectedDoc(null);
              }}
              className="absolute -top-10 right-0 p-2 text-white hover:text-white/70 transition-colors"
            >
              <X size={24} />
            </button>
            <img
              src={selectedDoc.url}
              alt={selectedDoc.name}
              className="w-full h-auto rounded-xl"
            />
            <p className="text-center text-white mt-4 text-sm">
              {selectedDoc.name}
            </p>
          </div>
        </div>
      )}

      {/* Approve Document Modal */}
      <ConfirmationModal
        isOpen={showApproveModal}
        onClose={() => {
          setShowApproveModal(false);
          setLicenseToApprove(null);
        }}
        onConfirm={handleApproveLicense}
        title="Approve License"
        message={`Are you sure you want to approve the ${getLicenseTypeLabel(
          licenseToApprove?.licenseType || ""
        )} license? This action cannot be undone.`}
        confirmText="Approve License"
        isLoading={isProcessing}
        type="approve"
      />
    </div>
  );
}
