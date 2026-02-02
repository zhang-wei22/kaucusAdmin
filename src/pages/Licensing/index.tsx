import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FileCheck,
  Search,
  Filter,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  Download,
  MessageSquare,
  Building2,
  MapPin,
  Calendar,
  FileText,
  User,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  StatusBadge,
  getStatusVariant,
  getParticipantTypeLabel,
} from "@/components/ui/status-badge";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import {
  LIST_COMPANY_KYC,
  APPROVE_COMPANY_KYC,
} from "@/features/companyKyc/lib/companyKycApi";
import { mockApi, type LicenseApplication } from "@/lib/mock-data";
import Notification from "@/components/ui/Notification";

const statusConfig: Record<
  string,
  { label: string; icon: React.ElementType; color: string }
> = {
  // "under-review": {
  //   label: "Under Review",
  //   icon: Eye,
  //   color: "bg-primary/10 text-primary",
  // },
  approved: {
    label: "Approved",
    icon: CheckCircle,
    color: "bg-success/10 text-success",
  },
   pending: {
    label: "Pending",
    icon: Clock,
    color: "bg-warning/10 text-warning",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    color: "bg-destructive/10 text-destructive",
  },
  // suspended: {
  //   label: "Suspended",
  //   icon: AlertCircle,
  //   color: "bg-muted text-muted-foreground",
  // },
};

interface KycData {
  id: string;
  legal_name: string;
  business_type: string;
  document_type: string;
  document_kyc_type: string;
  verification_status: string;
  document_url: string;
  created_at: string;
}

export default function LicensingPage() {
  const { status } = useParams<{ status: string }>();
  const [applications, setApplications] = useState<LicenseApplication[]>([]);
  const [kycData, setKycData] = useState<KycData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedApplication, setSelectedApplication] =
    useState<LicenseApplication | null>(null);
  const [selectedKyc, setSelectedKyc] = useState<KycData | null>(null);
  const [viewMode, setViewMode] = useState<"mock" | "kyc">("kyc");

  // Modal states
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showRequestInfoModal, setShowRequestInfoModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [requestInfoMessage, setRequestInfoMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Notifications
  const [notifications, setNotifications] = useState<
    { message: string; type: "success" | "error"; id: number }[]
  >([]);

  const addNotification = (message: string, type: "success" | "error") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { message, type, id }]);
  };

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const config = status ? statusConfig[status] : null;
  const pageTitle = config?.label || "All Applications";
  const StatusIcon = config?.icon || FileCheck;

  // Map URL status to API status
  const apiStatus = status === "under-review" ? "under_review" : status;

  useEffect(() => {
    fetchData();
  }, [apiStatus]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Fetch real KYC data
      const kycResponse = await LIST_COMPANY_KYC({ page: 1, limit: 50 });
      if (kycResponse) {
        setKycData(kycResponse);
      }

      kycResponse.forEach((kyc) => {
        console.log("KYC Data:", kyc.verification_status);
      });

      // Also fetch mock applications for fallback
      const mockData = await mockApi.getLicenseApplications(apiStatus);
      setApplications(mockData);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      addNotification("Failed to load license applications", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredKyc = kycData.filter((kyc) => {
    const matchesSearch =
      kyc.legal_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      kyc.business_type?.toLowerCase().includes(searchQuery.toLowerCase());

    if (status === "approved") {
      return matchesSearch && kyc.verification_status === "approved";
    } else if (status === "rejected") {
      return matchesSearch && kyc.verification_status === "rejected";
    } else if (status === "pending") {
      return matchesSearch && kyc.verification_status === "pending";
    }
    return matchesSearch;
  });

  const filteredApplications = applications.filter(
    (app) =>
      app.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.jurisdiction.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleApprove = async () => {
    if (!selectedKyc) return;

    setIsProcessing(true);
    try {
      await APPROVE_COMPANY_KYC({ kyc_id: selectedKyc.id });
      addNotification(
        `Successfully approved license for ${selectedKyc.legal_name}`,
        "success",
      );
      setShowApproveModal(false);
      setSelectedKyc(null);
      fetchData();
    } catch (error: any) {
      const message =
        error.response?.status === 401
          ? "Session expired. Please sign back in."
          : error.message || "Failed to approve KYC.";
      addNotification(message, "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedKyc || !rejectReason.trim()) return;

    setIsProcessing(true);
    try {
      // Mock reject - real API endpoint would be added here
      await mockApi.rejectLicense(selectedKyc.id, rejectReason);
      addNotification(
        `License rejected for ${selectedKyc.legal_name}`,
        "success",
      );
      setShowRejectModal(false);
      setRejectReason("");
      setSelectedKyc(null);
      fetchData();
    } catch (error) {
      addNotification("Failed to reject license", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRequestInfo = async () => {
    if (!selectedKyc || !requestInfoMessage.trim()) return;

    setIsProcessing(true);
    try {
      await mockApi.requestMoreInfo(selectedKyc.id, requestInfoMessage);
      addNotification("Information request sent successfully", "success");
      setShowRequestInfoModal(false);
      setRequestInfoMessage("");
    } catch (error) {
      addNotification("Failed to send request", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  const parseDocuments = (
    docUrl: string,
  ): { name: string; fileUrls: string[] }[] => {
    try {
      return docUrl ? JSON.parse(docUrl) : [];
    } catch {
      return [];
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-success/10 text-success border-success/20";
      case "rejected":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "pending":
        return "bg-warning/10 text-warning border-warning/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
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
      {/* Notifications */}
      {notifications.map((n) => (
        <Notification
          key={n.id}
          message={n.message}
          type={n.type}
          onClose={() => removeNotification(n.id)}
        />
      ))}

      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground">Licensing & Approvals</span>
          {status && (
            <>
              <ChevronRight size={14} />
              <span className="text-foreground">{pageTitle}</span>
            </>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <FileCheck className="text-primary" />
              Licensing & Approvals
            </h1>
            <p className="text-muted-foreground mt-1">
              Review and manage license applications and company KYC
            </p>
          </div>

          {/* View Toggle */}
          {/* <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
            <button
              onClick={() => setViewMode("kyc")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                viewMode === "kyc"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Company KYC
            </button>
            <button
              onClick={() => setViewMode("mock")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                viewMode === "mock"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Mock Data
            </button>
          </div>
           */}
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        <Link
          to="/licensing"
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
            !status
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          }`}
        >
          <FileCheck size={16} />
          All
        </Link>
        {Object.entries(statusConfig).map(
          ([key, { label, icon: Icon, color }]) => (
            <Link
              key={key}
              to={`/licensing/${key}`}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                status === key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : `${color} hover:opacity-80`
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ),
        )}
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
            placeholder="Search by entity name or jurisdiction..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Clock size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {
                    kycData.filter((k) => k.verification_status === "pending")
                      .length
                  }
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Eye size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {
                    applications.filter((a) => a.status === "under_review")
                      .length
                  }
                </p>
                <p className="text-sm text-muted-foreground">Under Review</p>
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
                  {
                    kycData.filter((k) => k.verification_status === "approved")
                      .length
                  }
                </p>
                <p className="text-sm text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-destructive/10">
                <XCircle size={20} className="text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {
                    kycData.filter((k) => k.verification_status === "rejected")
                      .length
                  }
                </p>
                <p className="text-sm text-muted-foreground">Rejected</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {viewMode === "kyc" ? (
        /* KYC Data View */
        <div className="space-y-4">
          {filteredKyc.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileCheck
                  className="mx-auto text-muted-foreground mb-4"
                  size={48}
                />
                <p className="text-muted-foreground">
                  No KYC applications found
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredKyc.map((kyc) => {
              const documents = parseDocuments(kyc.document_url);
              const isPending = kyc.verification_status === "pending";

              return (
                <Card key={kyc.id} className="overflow-hidden hover-lift">
                  {/* Header */}
                  <div className="p-6 border-b border-border">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary/10">
                          <Building2 size={24} className="text-primary" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-lg font-semibold text-foreground">
                            {kyc.legal_name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <FileText size={14} />
                              {kyc.business_type?.charAt(0).toUpperCase() +
                                kyc.business_type?.slice(1)}
                            </span>
                            <span className="flex items-center gap-1">
                              <User size={14} />
                              {kyc.document_kyc_type?.charAt(0).toUpperCase() +
                                kyc.document_kyc_type?.slice(1)}{" "}
                              KYC
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {new Date(kyc.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${getStatusColor(kyc.verification_status)}`}
                      >
                        {kyc.verification_status === "approved" && (
                          <CheckCircle size={16} />
                        )}
                        {kyc.verification_status === "rejected" && (
                          <XCircle size={16} />
                        )}
                        {kyc.verification_status === "pending" && (
                          <Clock size={16} />
                        )}
                        {kyc.verification_status?.charAt(0).toUpperCase() +
                          kyc.verification_status?.slice(1)}
                      </div>
                    </div>
                  </div>

                  {/* Documents */}
                  {documents.length > 0 && (
                    <div className="p-6 bg-muted/30">
                      <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <FileText size={16} />
                        Submitted Documents ({documents.length})
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                        {documents.map((doc, idx) =>
                          doc.fileUrls.map((url, fileIdx) => (
                            <a
                              key={`${idx}-${fileIdx}`}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center gap-3 p-4 rounded-xl border border-border bg-background hover:border-primary hover:shadow-sm transition-all"
                            >
                              <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                                PDF
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-foreground group-hover:text-primary truncate">
                                  {doc.name?.charAt(0).toUpperCase() +
                                    doc.name?.slice(1)}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Click to view
                                </p>
                              </div>
                              <Eye
                                size={16}
                                className="text-muted-foreground group-hover:text-primary"
                              />
                            </a>
                          )),
                        )}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="p-6 border-t border-border flex flex-wrap items-center justify-end gap-3">
                    <button
                      onClick={() => {
                        setSelectedKyc(kyc);
                        setShowRequestInfoModal(true);
                      }}
                      className="px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <MessageSquare size={16} className="inline mr-2" />
                      Request Info
                    </button>
                    {isPending && (
                      <>
                        <button
                          onClick={() => {
                            setSelectedKyc(kyc);
                            setShowRejectModal(true);
                          }}
                          className="px-4 py-2 bg-destructive/10 text-destructive rounded-lg text-sm font-medium hover:bg-destructive/20 transition-colors"
                        >
                          <XCircle size={16} className="inline mr-2" />
                          Reject
                        </button>
                        <button
                          onClick={() => {
                            setSelectedKyc(kyc);
                            setShowApproveModal(true);
                          }}
                          className="px-4 py-2 bg-success text-success-foreground rounded-lg text-sm font-medium hover:bg-success/90 transition-colors"
                        >
                          <CheckCircle size={16} className="inline mr-2" />
                          Approve
                        </button>
                      </>
                    )}
                  </div>
                </Card>
              );
            })
          )}
        </div>
      ) : (
        /* Mock Data View - Grid Layout */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Applications List */}
          <Card>
            <CardHeader>
              <CardTitle>
                Applications ({filteredApplications.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {filteredApplications.length === 0 ? (
                <div className="text-center py-12">
                  <FileCheck
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">No applications found</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {filteredApplications.map((app) => (
                    <button
                      key={app.id}
                      onClick={() => setSelectedApplication(app)}
                      className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                        selectedApplication?.id === app.id ? "bg-accent" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1 flex-1">
                          <p className="font-medium text-foreground">
                            {app.participantName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {getParticipantTypeLabel(app.participantType)} •{" "}
                            {app.jurisdiction}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Submitted:{" "}
                            {new Date(app.submittedDate).toLocaleDateString()}
                          </p>
                        </div>
                        <StatusBadge variant={getStatusVariant(app.status)}>
                          {app.status.replace("_", " ")}
                        </StatusBadge>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Application Detail */}
          <Card>
            <CardHeader>
              <CardTitle>Application Details</CardTitle>
            </CardHeader>
            <CardContent>
              {!selectedApplication ? (
                <div className="text-center py-12">
                  <FileCheck
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">
                    Select an application to view details
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Entity Summary */}
                  <div className="space-y-3">
                    <h3 className="font-medium text-foreground">
                      Entity Summary
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Entity Name</p>
                        <p className="font-medium">
                          {selectedApplication.participantName}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Entity Type</p>
                        <p className="font-medium">
                          {getParticipantTypeLabel(
                            selectedApplication.participantType,
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">License Type</p>
                        <p className="font-medium">
                          {selectedApplication.licenseType}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Jurisdiction</p>
                        <p className="font-medium">
                          {selectedApplication.jurisdiction}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Documents */}
                  <div className="space-y-3">
                    <h3 className="font-medium text-foreground">
                      Submitted Documents
                    </h3>
                    <div className="space-y-2">
                      {selectedApplication.documents.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <StatusBadge
                              variant={getStatusVariant(doc.status)}
                              dot
                            >
                              {doc.status}
                            </StatusBadge>
                            <div>
                              <p className="text-sm font-medium">{doc.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {doc.fileSize}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-background rounded-lg transition-colors">
                              <Eye
                                size={16}
                                className="text-muted-foreground"
                              />
                            </button>
                            <button className="p-2 hover:bg-background rounded-lg transition-colors">
                              <Download
                                size={16}
                                className="text-muted-foreground"
                              />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Comments */}
                  {selectedApplication.comments.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-medium text-foreground">Comments</h3>
                      <div className="space-y-2">
                        {selectedApplication.comments.map((comment) => (
                          <div
                            key={comment.id}
                            className="p-3 bg-muted/50 rounded-lg"
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <MessageSquare
                                size={14}
                                className="text-muted-foreground"
                              />
                              <span className="text-sm font-medium">
                                {comment.author}
                              </span>
                              {comment.isInternal && (
                                <span className="text-xs bg-warning/10 text-warning px-2 py-0.5 rounded">
                                  Internal
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {comment.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Confirmation Modals */}
      <ConfirmationModal
        isOpen={showApproveModal}
        onClose={() => setShowApproveModal(false)}
        onConfirm={handleApprove}
        title="Approve License Application"
        message={`Are you sure you want to approve the license application for "${selectedKyc?.legal_name}"? This action will grant them access to the platform.`}
        type="approve"
        confirmText="Approve License"
        isLoading={isProcessing}
      />

      <ConfirmationModal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onConfirm={handleReject}
        title="Reject License Application"
        message={`Please provide a reason for rejecting the license application for "${selectedKyc?.legal_name}".`}
        type="reject"
        confirmText="Reject License"
        isLoading={isProcessing}
        requireReason
        reason={rejectReason}
        onReasonChange={setRejectReason}
        reasonPlaceholder="Enter rejection reason..."
      />

      <ConfirmationModal
        isOpen={showRequestInfoModal}
        onClose={() => setShowRequestInfoModal(false)}
        onConfirm={handleRequestInfo}
        title="Request Additional Information"
        message={`Send an information request to "${selectedKyc?.legal_name}".`}
        type="info"
        confirmText="Send Request"
        isLoading={isProcessing}
        requireReason
        reason={requestInfoMessage}
        onReasonChange={setRequestInfoMessage}
        reasonPlaceholder="Enter your request for additional information..."
      />
    </div>
  );
}
