/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Building2,
  ChevronRight,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  CheckCircle,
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
import Notification from "@/components/ui/Notification";

import {
  LIST_COMPANY_KYC,
  APPROVE_COMPANY_KYC,
  UPDATE_COMPANY_KYC_DOCUMENT_STATUS,
} from "@/features/companyKyc/lib/companyKycApi";

interface Kycs {
  id: string;
  company_id: string;
  legal_name: string;
  email?: string;
  phone?: string;
  jurisdiction?: string;
  registerationDate?: string;
  business_type: string;
  document_type: string;
  document_kyc_type: string;
  document_url: string;
  verification_status: string;
  verified_at: string;
  kycs: any[];
  licenses: License[];
}

interface KycDocument {
  id: string | number;
  name: string;
  fileUrls: string[];
  url?: string;
  status: "pending" | "approved" | "rejected" | "declined";
  type?: "image" | "pdf";
}

interface License {
  id: string;
  type: string;
  status: "approved" | "rejected" | "pending";
  submittedDate: string;
  reviewedDate?: string;
  documents: KycDocument[];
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

const getLicenseColor = (type: string) => {
  switch (type) {
    case "broker":
      return "bg-success/10 text-success border-success/20";
    case "dealer":
      return "bg-destructive/10 text-destructive border-destructive/20";
    case "issuing_house":
      return "bg-warning/10 text-warning border-warning/20";
    case "market_maker":
      return "bg-primary/10 text-primary border-primary/20";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};

const getLicenseIcon = (license: string) => {
  switch (license) {
    case "broker":
      return <CheckCircle size={14} className="text-success" />;
    case "dealer":
      return <Clock size={14} className="text-destructive" />;
    case "issuing_house":
      return <CheckCircle2 size={14} className="text-warning" />;
    default:
      return <Clock size={14} className="text-muted-foreground" />;
  }
};

const isLicenseReadyForApprove = (license: License) => {
  return (
    license.documents.length > 0 &&
    license.documents.every((doc) => doc.status === "approved")
  );
};

const hasPendingDocument = (license: License) => {
  return license.documents.some((doc) => doc.status === "pending");
};

export default function LicensingPage() {
  const [kycData, setKycData] = useState<Kycs[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [totalKycCount, setTotalKycCount] = useState(0);
  const [selectedKyc, setSelectedKyc] = useState<Kycs | null>(null);
  const [selectedLicense, setSelectedLicense] = useState<License | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<KycDocument | null>(null);
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<
    "pending" | "approved" | "rejected"
  >("pending");

  // Approval modals

  const [showApproveModal, setShowApproveModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [approvalLicenseType, setApprovalLicenseType] = useState<string | null>(
    null,
  );

  const [processingDocuments, setProcessingDocuments] = useState<
    Record<string, boolean>
  >({});

  // Notification state
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await LIST_COMPANY_KYC({ page: 1, limit: 50 });
        setTotalKycCount(res.meta.total);

        const formatDate = (d?: string) => (d ? d.slice(0, 10) : "");

        const normalized = res.data.map((item: any) => {
          const licenses = item.kycs.map((k: any) => ({
            id: k.id,
            type: k.document_kyc_type,
            status: k.verification_status as "approved" | "rejected" | "pending",
            submittedDate: formatDate(item.date_submitted),
            reviewedDate: formatDate(k.verified_at),
            documents: JSON.parse(k.document_url || "[]"),
          }));

          return {
            id: item.kycs[0].id,
            company_id: item.company_id,

            email: item.email,
            phone: item.phone_no,
            jurisdiction: item.jurisdiction,
            registerationDate: item.registered_date,

            legal_name: item.kycs[0].legal_name,
            business_type: item.kycs[0].business_type,
            document_type: item.kycs[0].document_type,
            document_kyc_type: item.kycs[0].document_kyc_type,
            document_url: item.kycs[0].document_url,
            verification_status: item.kycs[0].verification_status,
            verified_at: item.kycs[0].verified_at,
            kycs: item.kycs,
            licenses,
          };
        });

        setKycData(normalized);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredKycData = kycData.filter((data) => {
    const matchesSearch =
      data.business_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      data.document_kyc_type
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      data.document_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      data.legal_name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = data.verification_status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Statistics
  const totalKyc = kycData.length;

  const approvedKyc = kycData.filter(
    (k) => k.verification_status === "approved",
  ).length;

  const pendingKyc = kycData.filter(
    (k) => k.verification_status === "pending",
  ).length;

  //   const rejectedKyc = kycData.filter(
  //     (k) => k.verification_status === "rejected",
  //   ).length;

  // Handle Functions

  const handleKycClick = (kyc: Kycs) => {
    setSelectedKyc(kyc);
    setSelectedLicense(kyc.licenses[0]);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleDocumentClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleApproveKyc = async (kycId: string, documentKycType?: string) => {
    setIsProcessing(true);

    console.log(kycId, "this is the current kyc i am in");
    try {
      const payload: any = { kyc_id: kycId };
      if (documentKycType) {
        payload.document_kyc_type = documentKycType;
      }

      await APPROVE_COMPANY_KYC(payload);

      // Update local state - update the specific license by its ID
      const updatedKycData: Kycs[] = kycData.map((company) => {
        const updatedLicenses: License[] = company.licenses.map((license) =>
          license.id === kycId
            ? { ...license, status: "approved" as "approved" }
            : license,
        );

        return {
          ...company,
          licenses: updatedLicenses,
        };
      });

      setKycData(updatedKycData);

      if (selectedKyc) {
        const updatedSelected: Kycs = {
          ...selectedKyc,
          licenses: selectedKyc.licenses.map((license) =>
            license.id === kycId
              ? { ...license, status: "approved" as "approved" }
              : license,
          ),
        };
        setSelectedKyc(updatedSelected);
      }

      // Show success notification
      const licenseType = selectedKyc?.licenses.find(
        (l) => l.id === kycId,
      )?.type;
      const licenseLabel = licenseType
        ? `${getLicenseTypeLabel(licenseType)} License`
        : "License";
      setNotification({
        message: `${licenseLabel} for "${selectedKyc?.legal_name}" has been approved successfully!`,
        type: "success",
      });

      // Close modal and drawer after notification appears
      setTimeout(() => {
        setShowApproveModal(false);
        if (!documentKycType) {
          setIsDrawerOpen(false);
        } else {
          // Refresh selected KYC data
          const updated = kycData.find((k) => k.id === kycId);
          if (updated) {
            setSelectedKyc(updated);
          }
        }
      }, 500);
    } catch (err: any) {
      console.error("Approval failed", err);

      // Show error notification
      const errorMessage =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to approve KYC. Please try again.";

      setNotification({
        message: errorMessage,
        type: "error",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const updateLocalDocumentStatus = (
    licenseType: string,
    documentId: string | number,
    newStatus: "approved" | "rejected" | "declined" | "pending",
  ) => {
    if (!selectedKyc) return;

    const updatedLicense = selectedKyc.licenses.map((license) => {
      if (license.type !== licenseType) return license;

      const updatedDocuments = license.documents.map((doc) =>
        doc.id === documentId ? { ...doc, status: newStatus } : doc,
      );

      const computedLicenseStatus: "approved" | "rejected" | "pending" =
        updatedDocuments.every((d) => d.status === "approved")
          ? "approved"
          : updatedDocuments.every((d) => d.status === "declined" || d.status === "rejected")
          ? "rejected"
          : "pending";

      return {
        ...license,
        documents: updatedDocuments,
        status: computedLicenseStatus,
      };
    });

    const updatedKyc = { ...selectedKyc, licenses: updatedLicense };
    setSelectedKyc(updatedKyc);
    setKycData((prev) =>
      prev.map((company) =>
        company.id === selectedKyc.id ? updatedKyc : company,
      ),
    );
  };

  const handleDocumentStatus = async (
    licenseId: string,
    licenseType: string,
    documentId: string | number,
    newStatus: "approved" | "rejected",
  ) => {
    if (!selectedKyc) return;

    const docKey = `${licenseId}-${documentId}`;
    setProcessingDocuments((prev) => ({ ...prev, [docKey]: true }));

    try {
      await UPDATE_COMPANY_KYC_DOCUMENT_STATUS({
        kyc_id: licenseId,
        document_id: documentId,
        status: newStatus,
      });

      updateLocalDocumentStatus(
        licenseType,
        documentId,
        newStatus === "approved" ? "approved" : "declined",
      );

      setNotification({
        message: `Document ${documentId} has been ${newStatus} successfully.`,
        type: "success",
      });
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.message || err?.message ||
        "Failed to update document status. Please try again.";

      setNotification({ message: errorMessage, type: "error" });
    } finally {
      setProcessingDocuments((prev) => {
        const next = { ...prev };
        delete next[docKey];
        return next;
      });
    }
  };

  const getDocsForLicense = (licenseType: string) => {
    const license = selectedKyc?.licenses.find((l) => l.type === licenseType);
    return license?.documents || [];
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Notification */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground">Licensing & Approval</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Building2 className="text-primary" />
              All Licensing & Approval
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
                  {totalKycCount}
                </p>
                <p className="text-sm text-muted-foreground">
                  Total KYC Applications
                </p>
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
                <p className="text-2xl font-bold text-foreground">{totalKyc}</p>
                <p className="text-sm text-muted-foreground">Total Companies</p>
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
                  {approvedKyc}
                </p>
                <p className="text-sm text-muted-foreground">Approved</p>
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
                  {pendingKyc}
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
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

        <div className="flex gap-2 flex-wrap">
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

      {/* Kycs Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Companies ({filteredKycData.length})
          </CardTitle>
        </CardHeader>

        <CardContent>
          {filteredKycData.length === 0 ? (
            <div className="text-center py-12">
              <Building2
                className="mx-auto text-muted-foreground mb-4"
                size={48}
              />
              <p className="text-muted-foreground">No kycs found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredKycData.map((k) => (
                <div
                  key={k.id}
                  onClick={() => handleKycClick(k)}
                  className="p-4 border border-border rounded-xl cursor-pointer transition-all hover:border-primary/50 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Building2 size={20} className="text-primary" />
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground">
                          {k.legal_name}
                        </h3>
                      </div>
                    </div>
                    <Eye size={18} className="text-muted-foreground" />
                  </div>

                  {/* License Pills */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {k.licenses.map((license) => (
                      <div
                        key={license.type}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${getLicenseColor(license.type)}`}
                      >
                        {getLicenseIcon(license.type)}
                        {getLicenseTypeLabel(license.type)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* KYC Detail Side Drawer */}
      <SideDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        title={selectedKyc?.legal_name || "Kyc Request Details"}
        // subtitle={selectedKyc?.company_id}
        width="xl"
      >
        {selectedKyc && (
          <div className="space-y-4">
            {/* Company Info */}
            <div className="space-y-3">
              <h3 className="font-medium text-foreground">
                Company Information
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Email</span>
                  <p className="font-medium mt-1">{selectedKyc.email}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Phone</span>
                  <p className="font-medium mt-1">{selectedKyc.phone}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Jurisdiction</span>
                  <p className="font-medium mt-1">{selectedKyc.jurisdiction}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Registered</span>
                  <p className="font-medium mt-1">
                    {selectedKyc.registerationDate}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-medium text-foreground">
                Licenses ({selectedKyc.licenses.length})
              </h3>

              <Tabs
                defaultValue={selectedKyc.licenses[0]?.type}
                value={selectedLicense?.type || selectedKyc.licenses[0]?.type}
                onValueChange={(val) => {
                  const license = selectedKyc.licenses.find(
                    (l) => l.type === val,
                  );

                  console.log("value changed!!!!", val);
                  setSelectedLicense(license || null);
                }}
              >
                {/* Tabs */}
                <TabsList className="w-full flex flex-wrap gap-1">
                  {selectedKyc.licenses.map((license) => (
                    <TabsTrigger
                      key={license.type}
                      value={license.type}
                      className="text-xs"
                    >
                      {getLicenseTypeLabel(license.type)}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {/* Content */}
                {selectedKyc.licenses.map((license) => {
                  const licenseDocs = getDocsForLicense(license.type);

                  return (
                    <TabsContent key={license.type} value={license.type}>
                      <div className="space-y-4 pt-4">
                        {/* Status */}
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <span className="text-sm text-muted-foreground">
                            Status
                          </span>
                          <StatusBadge
                            variant={getStatusVariant(license.status)}
                            dot
                          >
                            {license.status.charAt(0).toUpperCase() + license.status.slice(1).toLowerCase()}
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

                        {/* Documents */}
                        <div className="space-y-2">
                          <h4 className="text-sm font-medium text-foreground">
                            {getLicenseTypeLabel(license.type)} KYC Documents
                          </h4>

                          {licenseDocs.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                              No documents uploaded for this license
                            </p>
                          ) : (
                            licenseDocs.map((doc) => {
                              const firstUrl = doc.fileUrls?.[0] || "";
                              return (
                                <div
                                  key={`${doc.id}-${doc.name}`}
                                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                                >
                                  <div className="flex items-start gap-2">
                                    {doc.type === "image" ? (
                                      <ImageIcon
                                        size={16}
                                        className="text-primary"
                                      />
                                    ) : (
                                      <FileText
                                        size={16}
                                        className="text-primary"
                                      />
                                    )}
                                    <div>
                                      <p className="text-sm font-medium">
                                        {doc.name}
                                      </p>
                                      <p className="text-xs text-muted-foreground">
                                        {doc.fileUrls.length} file(s)
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={() => {
                                        if (!firstUrl) return;
                                        if (doc.type === "image") {
                                          setSelectedDoc({ ...doc, url: firstUrl });
                                          setShowImagePreview(true);
                                        } else {
                                          handleDocumentClick(firstUrl);
                                        }
                                      }}
                                      className="p-1.5 hover:bg-muted rounded-lg"
                                      title="View document"
                                      disabled={!firstUrl}
                                    >
                                      <ExternalLink size={14} />
                                    </button>

                                    {doc.status === "pending" ? (
                                      <>
                                        <button
                                          onClick={() =>
                                            handleDocumentStatus(
                                              license.id,
                                              license.type,
                                              doc.id,
                                              "approved",
                                            )
                                          }
                                          disabled={
                                            !!processingDocuments[`${license.id}-${doc.id}`]
                                          }
                                          className={`px-2 py-1 text-xs rounded-md ${
                                            processingDocuments[`${license.id}-${doc.id}`]
                                              ? "bg-green-300 text-white cursor-not-allowed"
                                              : "bg-green-500 text-white hover:bg-green-600"
                                          }`}
                                        >
                                          Approve
                                        </button>
                                        <button
                                          onClick={() =>
                                            handleDocumentStatus(
                                              license.id,
                                              license.type,
                                              doc.id,
                                              "rejected",
                                            )
                                          }
                                          disabled={
                                            !!processingDocuments[`${license.id}-${doc.id}`]
                                          }
                                          className={`px-2 py-1 text-xs rounded-md ${
                                            processingDocuments[`${license.id}-${doc.id}`]
                                              ? "bg-red-300 text-white cursor-not-allowed"
                                              : "bg-red-500 text-white hover:bg-red-600"
                                          }`}
                                        >
                                          Decline
                                        </button>
                                      </>
                                    ) : (
                                      <StatusBadge
                                        variant={getStatusVariant(doc.status)}
                                        dot
                                      >
                                        {doc.status.charAt(0).toUpperCase() + doc.status.slice(1).toLowerCase()}
                                      </StatusBadge>
                                    )}
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>

                        {/* Approve License Button */}
                        {/** Button is visible always. Enabled if all docs are approved. */}
                        <button
                          onClick={() => {
                            setApprovalLicenseType(license.id);
                            setShowApproveModal(true);
                          }}
                          disabled={
                            !isLicenseReadyForApprove(license) ||
                            license.status !== "pending" ||
                            isProcessing
                          }
                          className={`w-full px-4 py-2 rounded-lg font-medium transition-colors mt-4 ${
                            isLicenseReadyForApprove(license) &&
                            license.status === "pending"
                              ? "bg-success text-success-foreground hover:bg-success/90 cursor-pointer"
                              : "bg-success/80 text-white cursor-not-allowed opacity-50"
                          }`}
                        >
                          Approve {getLicenseTypeLabel(license.type)}
                        </button>
                      </div>
                    </TabsContent>
                  );
                })}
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
              src={selectedDoc.url || selectedDoc.fileUrls?.[0] || ""}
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
          setApprovalLicenseType(null);
        }}
        onConfirm={() => {
          handleApproveKyc(approvalLicenseType || "");
        }}
        title="Approve License"
        message={`Are you sure you want to approve the ${selectedLicense ? getLicenseTypeLabel(selectedLicense.type) : ""
          } License for "${selectedKyc?.legal_name}"? This action cannot be undone.`}
        confirmText="Approve License"
        isLoading={isProcessing}
        type="approve"
      />
    </div>
  );
}
