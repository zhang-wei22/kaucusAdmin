import React, { useEffect, useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { KycCompliance } from "../types";
import {
  FileText,
  Shield,
  AlertCircle,
  Check,
  Clock,
  Eye,
  Download,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { INVESTOR_KYC } from "@/features/investorId/kyc/lib/KycApi";
import { KYCDetail } from "@/features/investorId/kyc/lib/kyc.types";
import { Shimmer } from "@/components/ui/shimmer";

interface KycComplianceSectionProps {
  kyc: KycCompliance;
  memberId?: number;
}

export const KycComplianceSection: React.FC<KycComplianceSectionProps> = ({
  kyc,
  memberId,
}) => {
  const [expandedDocs, setExpandedDocs] = useState<string | null>(null);
  const [kycDetail, setKycDetail] = useState<KYCDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  // Lazy load API data when section becomes visible
  useEffect(() => {
    if (!memberId || fetchedRef.current) return;

    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    let mounted = true;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting && !fetchedRef.current && mounted) {
          fetchedRef.current = true;
          setLoading(true);
          setError(null);

          try {
            const data = await INVESTOR_KYC(memberId);

            if (mounted) {
              if (data && data.data) {
                setKycDetail(data.data);
              } else {
                setError("No KYC data found for this investor");
              }
            }
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          } catch (err) {
            if (mounted) {
              setError("Failed to fetch KYC information");
            }
          } finally {
            if (mounted) {
              setLoading(false);
            }
          }
        }
      },
      { threshold: 0.9 },
    );

    observer.observe(sectionElement);

    return () => {
      mounted = false;
      observer.unobserve(sectionElement);
    };
  }, [memberId]);

  const getDocStatusVariant = (
    status: string,
  ): "success" | "warning" | "destructive" | "primary" | "muted" | "info" => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "success";
      case "pending":
        return "warning";
      case "rejected":
        return "destructive";
      default:
        return "muted";
    }
  };

  const getDocStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return <Check className="w-4 h-4 text-green-500" />;
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "rejected":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <FileText className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <Card ref={sectionRef} className="border-l-4 border-l-purple-500">
      <CardHeader className="pb-3">
        <CardTitle>KYC & Compliance</CardTitle>
        <CardDescription>
          Know Your Customer verification and compliance status
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Compliance Status Overview - Hardcoded PEP & Sanctions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* PEP Status */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                PEP Status
              </span>
            </div>
            <StatusBadge variant="success">Clean</StatusBadge>
          </div>

          {/* Sanctions List Check */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Sanctions Check
              </span>
            </div>
            <div className="inline-block px-3 py-1 rounded-full text-sm font-medium border bg-green-100 text-green-800 border-green-300">
              Clean
            </div>
          </div>

          {/* Documents Count */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Documents
              </span>
            </div>
            <div className="text-2xl font-bold text-foreground">
              {loading ? (
                <Shimmer className="h-8 w-8" />
              ) : (
                kycDetail?.documents?.length || 0
              )}
            </div>
          </div>
        </div>

        {/* API Data Section - Identification & Review Status */}
        {memberId ? (
          loading ? (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-200/30 dark:bg-blue-950/20">
                <h3 className="font-semibold text-foreground mb-3">
                  Identification Information
                </h3>
                <div className="space-y-3">
                  <Shimmer className="h-6 w-48" />
                  <Shimmer className="h-6 w-64" />
                  <Shimmer className="h-6 w-40" />
                </div>
              </div>
              <div className="p-4 rounded-lg bg-purple-50/50 border border-purple-200/30 dark:bg-purple-950/20">
                <h3 className="font-semibold text-foreground mb-3">
                  KYC Review Status
                </h3>
                <div className="space-y-3">
                  <Shimmer className="h-6 w-32" />
                  <Shimmer className="h-6 w-48" />
                  <Shimmer className="h-6 w-40" />
                </div>
              </div>
            </div>
          ) : error ? (
            <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200/30 dark:bg-amber-950/20">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                No KYC Data Available
              </h3>
              <p className="text-sm text-muted-foreground">{error}</p>
            </div>
          ) : kycDetail ? (
            <>
              {/* Identification Information from API */}
              <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-200/30 dark:bg-blue-950/20">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-500" />
                  Identification Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">
                      ID Type
                    </p>
                    <p className="text-base font-semibold text-foreground mt-1">
                      {kycDetail.identification?.id_type || "Not Available"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">
                      ID Number
                    </p>
                    <p className="text-base font-semibold text-foreground mt-1 font-mono">
                      {kycDetail.identification?.id_number || "Not Available"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">
                      Tax ID
                    </p>
                    <p className="text-base font-semibold text-foreground mt-1 font-mono">
                      {kycDetail.identification?.tax_id || "Not Available"}
                    </p>
                  </div>
                  {/* {kycDetail.identification?.company_reg_number && ( */}
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-semibold">
                        Company Reg Number
                      </p>
                      <p className="text-base font-semibold text-foreground mt-1 font-mono">
                        {kycDetail.identification.company_reg_number || "Not Available"}
                      </p>
                    </div>
                  {/* )} */}
                </div>
              </div>

              {/* KYC Review Status from API */}
              <div className="p-4 rounded-lg bg-purple-50/50 border border-purple-200/30 dark:bg-purple-950/20">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-500" />
                  KYC Review Status
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">
                      Review Level
                    </p>
                    <p className="text-base font-semibold text-foreground mt-1 capitalize">
                      {kycDetail.level}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">
                      Review Status
                    </p>
                    <div className="mt-1">
                      <StatusBadge
                        variant={
                          kycDetail.status === "approved"
                            ? "success"
                            : kycDetail.status === "pending"
                              ? "warning"
                              : "destructive"
                        }
                      >
                        {kycDetail.status.charAt(0).toUpperCase() +
                          kycDetail.status.slice(1)}
                      </StatusBadge>
                    </div>
                  </div>
                  {kycDetail.rejection_reason && (
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-semibold">
                        Rejection Reason
                      </p>
                      <p className="text-base font-semibold text-foreground mt-1">
                        {kycDetail.rejection_reason}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">
                      Reviewed By
                    </p>
                    <p className="text-base font-semibold text-foreground mt-1">
                      {kycDetail.reviewed_by}
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-xs text-muted-foreground uppercase font-semibold">
                      Reviewed At
                    </p>
                    <p className="text-base font-semibold text-foreground mt-1">
                      {new Date(kycDetail.reviewed_at).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Documents from API */}
              {kycDetail.documents && kycDetail.documents.length > 0 && (
                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    KYC Documents from API
                  </h3>
                  <div className="space-y-2">
                    {kycDetail.documents.map((doc, idx) => (
                      <div
                        key={idx}
                        className="border border-border rounded-lg overflow-hidden hover:bg-muted/30 transition-colors"
                      >
                        <button
                          onClick={() =>
                            setExpandedDocs(
                              expandedDocs === `api-${idx}`
                                ? null
                                : `api-${idx}`,
                            )
                          }
                          className="w-full p-4 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 flex-1 text-left">
                            <div className="flex-shrink-0">
                              {getDocStatusIcon(doc.status)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-foreground truncate">
                                {doc.name}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                Uploaded: {doc.uploaded_at}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <StatusBadge
                              variant={getDocStatusVariant(doc.status)}
                            >
                              {doc.status.charAt(0).toUpperCase() +
                                doc.status.slice(1)}
                            </StatusBadge>
                            {expandedDocs === `api-${idx}` ? (
                              <ChevronUp className="w-5 h-5 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-muted-foreground" />
                            )}
                          </div>
                        </button>

                        {expandedDocs === `api-${idx}` && (
                          <div className="px-4 py-3 bg-muted/30 border-t border-border flex items-center justify-between text-sm">
                            <div className="space-y-2">
                              <p className="text-muted-foreground">
                                <span className="font-medium">Type:</span>{" "}
                                {doc.type}
                              </p>
                              {doc.url && (
                                <p className="text-muted-foreground">
                                  <span className="font-medium">
                                    Document URL:
                                  </span>{" "}
                                  {doc.url}
                                </p>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <a
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 hover:bg-muted rounded-md transition-colors"
                                title="View document"
                              >
                                <Eye className="w-4 h-4" />
                              </a>
                              <a
                                href={doc.url}
                                download
                                className="p-2 hover:bg-muted rounded-md transition-colors"
                                title="Download document"
                              >
                                <Download className="w-4 h-4" />
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : null
        ) : (
          <div className="p-4 rounded-lg bg-muted/50 border border-border text-center">
            <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              No investor ID provided
            </p>
          </div>
        )}

        {/* Compliance Notes */}
        {kyc?.complianceNotes && (
          <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200/30 dark:bg-amber-950/20">
            <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              Compliance Notes
            </h3>
            <p className="text-sm text-foreground leading-relaxed">
              {kyc.complianceNotes}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
