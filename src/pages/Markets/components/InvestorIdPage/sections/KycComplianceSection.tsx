import React, { useState } from "react";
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

interface KycComplianceSectionProps {
  kyc: KycCompliance;
}

export const KycComplianceSection: React.FC<KycComplianceSectionProps> = ({
  kyc,
}) => {
  const [expandedDocs, setExpandedDocs] = useState<string | null>(null);

  const getDocStatusVariant = (
    status: string,
  ): "success" | "warning" | "destructive" | "primary" | "muted" | "info" => {
    switch (status) {
      case "verified":
        return "success";
      case "pending":
        return "warning";
      case "rejected":
        return "destructive";
      default:
        return "muted";
    }
  };

  const getSanctionsStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      clean: "bg-green-100 text-green-800 border-green-300",
      under_review: "bg-yellow-100 text-yellow-800 border-yellow-300",
      flagged: "bg-red-100 text-red-800 border-red-300",
    };
    return colors[status] || colors.clean;
  };

  const getDocStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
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
    <Card className="border-l-4 border-l-purple-500">
      <CardHeader className="pb-3">
        <CardTitle>KYC & Compliance</CardTitle>
        <CardDescription>
          Know Your Customer verification and compliance status
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Compliance Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* PEP Status */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                PEP Status
              </span>
            </div>
            <StatusBadge variant={kyc.pepStatus ? "warning" : "success"}>
              {kyc.pepStatus ? "Flagged" : "Clean"}
            </StatusBadge>
          </div>

          {/* Sanctions List Check */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Sanctions Check
              </span>
            </div>
            <div
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getSanctionsStatusColor(
                kyc.sanctionsListCheck,
              )}`}
            >
              {kyc.sanctionsListCheck
                .split("_")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")}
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
            <p className="text-2xl font-bold text-foreground">
              {kyc.kycDocuments.length}
            </p>
          </div>
        </div>

        {/* Identification Information */}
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
                {kyc.governmentIdType.replace("_", " ").toUpperCase()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase font-semibold">
                ID Number
              </p>
              <p className="text-base font-semibold text-foreground mt-1 font-mono">
                {kyc.governmentIdNumber}
              </p>
            </div>
            {kyc.companyRegNumber && (
              <div>
                <p className="text-xs text-muted-foreground uppercase font-semibold">
                  Company Reg Number
                </p>
                <p className="text-base font-semibold text-foreground mt-1 font-mono">
                  {kyc.companyRegNumber}
                </p>
              </div>
            )}
            <div>
              <p className="text-xs text-muted-foreground uppercase font-semibold">
                Tax ID
              </p>
              <p className="text-base font-semibold text-foreground mt-1 font-mono">
                {kyc.taxId}
              </p>
            </div>
          </div>
        </div>

        {/* KYC Documents */}
        <div className="border-t border-border pt-6">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            KYC Documents
          </h3>
          <div className="space-y-2">
            {kyc.kycDocuments.map((doc) => (
              <div
                key={doc.id}
                className="border border-border rounded-lg overflow-hidden hover:bg-muted/30 transition-colors"
              >
                <button
                  onClick={() =>
                    setExpandedDocs(expandedDocs === doc.id ? null : doc.id)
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
                        Uploaded:{" "}
                        {new Date(doc.uploadDate).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <StatusBadge variant={getDocStatusVariant(doc.status)}>
                      {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                    </StatusBadge>
                    {expandedDocs === doc.id ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {expandedDocs === doc.id && (
                  <div className="px-4 py-3 bg-muted/30 border-t border-border flex items-center justify-between text-sm">
                    <div className="space-y-2">
                      <p className="text-muted-foreground">
                        <span className="font-medium">Type:</span> {doc.type}
                      </p>
                      {doc.expiryDate && (
                        <p className="text-muted-foreground">
                          <span className="font-medium">Expires:</span>{" "}
                          {new Date(doc.expiryDate).toLocaleDateString(
                            "en-US",
                            { year: "numeric", month: "short", day: "numeric" },
                          )}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-muted rounded-md transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-md transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Notes */}
        {kyc.complianceNotes && (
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
