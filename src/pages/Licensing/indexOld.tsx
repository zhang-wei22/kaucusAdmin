import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FileCheck,
  Search,
  Download,
  Building2,
  ChevronRight,
  Filter,
  User,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import {
  LIST_COMPANY_KYC,
  APPROVE_COMPANY_KYC,
} from "@/features/companyKyc/lib/companyKycApi";
import Notification from "@/components/ui/Notification";

/* ---------- COLOR PILL ---------- */
const pillColor = (status: string) => {
  switch (status) {
    case "approved":
      return "bg-success/10 text-success border-success/20";
    case "rejected":
      return "bg-destructive/10 text-destructive border-destructive/20";
    case "pending":
    default:
      return "bg-warning/10 text-warning border-warning/20";
  }
};

const getKycTypeIcon = (type: string) => {
  switch (type) {
    case "business_type":
      return <Building2 size={14} />;
    case "approved":
      return <CheckCircle2 size={14} />;
    case "rejected":
      return <XCircle size={14} />;
    case "pending":
      return <Clock size={14} />;
    default:
      return <FileText size={14} />;
  }
};

function KycDetailModal({
  isOpen,
  onClose,
  kyc,
  onApprove,
  onReject,
  onRequestInfo,
}: any) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  if (!kyc) return null;

  const documents = (() => {
    try {
      return kyc.document_url ? JSON.parse(kyc.document_url) : [];
    } catch {
      return [];
    }
  })();

  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm transition-all duration-300 ${isOpen
        ? "opacity-100 pointer-events-auto"
        : "opacity-0 pointer-events-none"
        }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl h-full bg-background shadow-xl transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Header */}
        <div className="p-6 border-b flex justify-between">
          <div>
            <h2 className="text-xl font-semibold">{kyc.legal_name}</h2>
            <p className="text-sm text-muted-foreground">
              {kyc.business_type} • {kyc.document_kyc_type} KYC
            </p>
          </div>
          <button onClick={onClose}>✕</button>
        </div>

        {/* Status */}
        <div className="p-6">
          <div className="flex items-center justify-between bg-muted/40 p-4 rounded-lg">
            <span className="text-sm text-muted-foreground">Status</span>
            <span className="font-medium">
              {kyc.verification_status.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Documents */}
        <div className="px-6 space-y-4 overflow-y-auto h-[calc(100%-260px)]">
          <h3 className="font-medium">Submitted Documents</h3>

          <div className="grid grid-cols-1 gap-3">
            {documents.map((doc: any, i: number) =>
              doc.fileUrls.map((url: string, j: number) => (
                <div
                  key={`${i}-${j}`}
                  className="flex items-center justify-between p-4 border rounded-lg hover:border-primary transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary/10 text-primary flex items-center justify-center rounded-lg text-xs font-bold">
                      PDF
                    </div>
                    <div>
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        PDF Document
                      </p>
                    </div>
                  </div>

                  <a
                    href={url}
                    download
                    className="p-2 rounded-lg hover:bg-muted transition"
                  >
                    <Download size={16} />
                  </a>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 pb-6 px-6 border-t flex justify-end gap-3 bg-muted/30">
          <button
            onClick={onRequestInfo}
            className="px-4 py-2 border rounded-lg text-sm hover:bg-muted transition"
          >
            Request Info
          </button>

          {kyc.verification_status === "pending" && (
            <button
              onClick={onApprove}
              className="px-5 py-2.5 bg-success text-success-foreground rounded-lg text-sm font-medium hover:scale-[1.03] shadow-md transition"
            >
              Approve
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LicensingPage() {
  const { status } = useParams();
  const [kycData, setKycData] = useState<any[]>([]);
  const [selectedKyc, setSelectedKyc] = useState<any>(null);
  const [showKycModal, setShowKycModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);

  const addNotification = (message: string, type: any) => {
    setNotifications((p) => [...p, { id: Date.now(), message, type }]);
  };

  useEffect(() => {
    setIsLoading(true);
    LIST_COMPANY_KYC({ page: 1, limit: 50 })
      .then(setKycData)
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = kycData.filter((k) => {
    const matchesSearch =
      k.legal_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      !statusFilter || k.verification_status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = async () => {
    await APPROVE_COMPANY_KYC({ kyc_id: selectedKyc.id });
    addNotification("Approved successfully", "success");
    setShowApproveModal(false);
    setShowKycModal(false);
  };

  const handleReject = () => {
    addNotification("Rejected (mock)", "error");
    setShowKycModal(false);
  };

  const handleRequestInfo = () => {
    addNotification("Request sent (mock)", "info");
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {notifications.map((n) => (
        <Notification key={n.id} {...n} />
      ))}

      {/* Header */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/">Dashboard</Link>
        <ChevronRight size={14} />
        <span>Licensing & Approvals</span>
      </div>

      <div>
        <h1 className="text-3xl font-semibold flex items-center gap-3">
          <FileCheck className="text-primary" />
          Licensing & Approvals
        </h1>
        <p className="text-muted-foreground mt-1">
          View companies with one or more license applications
        </p>
      </div>


      {/* Search + Filter */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company..."
            className="pl-10 pr-4 py-2 border rounded-lg w-72"
          />
        </div>

        <div className="relative">
          <Filter
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={16}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="pl-9 pr-4 py-2 border rounded-lg appearance-none bg-background"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* List */}
      {isLoading ? (
        <div className="flex justify-center items-center h-[40vh]">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((kyc) => (
            <Card
              key={kyc.id}
              onClick={() => {
                setSelectedKyc(kyc);
                setShowKycModal(true);
              }}
              className="cursor-pointer hover:shadow-lg transition"
            >
              <CardContent className="p-8 space-y-4">
                <div className="flex justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Building2 size={20} className="text-primary" />
                    </div>
                    <p className="font-semibold text-xl">
                      {kyc.legal_name}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <span className={`flex  gap-2 items-center px-3 py-1 rounded-full text-xs border bg-destructive/10 text-destructive border-destructive/20`}>
                    {getKycTypeIcon("business_type")}
                    {kyc.document_kyc_type.toUpperCase()}
                  </span>
                  <span className={`flex  gap-2 items-center px-3 py-1 rounded-full text-xs border bg-warning/10 text-warning border-warning/20`}>
                    {getKycTypeIcon("")}
                    {kyc.business_type.toUpperCase()}
                  </span>
                  <span className={`flex  gap-2 items-center px-3 py-1 rounded-full text-xs border ${pillColor(kyc.verification_status)}`}>
                    {getKycTypeIcon(kyc.verification_status.toLowerCase())}
                    {kyc.verification_status.toUpperCase()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <KycDetailModal
        isOpen={showKycModal}
        onClose={() => setShowKycModal(false)}
        kyc={selectedKyc}
        onApprove={() => setShowApproveModal(true)}
        onReject={handleReject}
        onRequestInfo={handleRequestInfo}
      />

      <ConfirmationModal
        isOpen={showApproveModal}
        onClose={() => setShowApproveModal(false)}
        onConfirm={handleApprove}
        title="Approve KYC"
        message="Confirm approval?"
        type="approve"
        confirmText="Approve"
      />
    </div>
  );
}
