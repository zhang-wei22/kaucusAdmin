import React, { useState } from "react";
import { FileText, ChevronDown, ChevronUp, Eye, Download } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { KYCDetail } from "@/features/investorId/kyc/lib/kyc.types";
import {
  getDocStatusVariant,
  getDocStatusIcon,
} from "../utils/kycComplianceUtils";

interface KycDocumentsProps {
  kycDetail: KYCDetail;
}

export const KycDocuments: React.FC<KycDocumentsProps> = ({ kycDetail }) => {
  const [expandedDocs, setExpandedDocs] = useState<string | null>(null);

  if (!kycDetail.documents || kycDetail.documents.length === 0) {
    return null;
  }

  return (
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
                  expandedDocs === `api-${idx}` ? null : `api-${idx}`,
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
                <StatusBadge variant={getDocStatusVariant(doc.status)}>
                  {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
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
                    <span className="font-medium">Type:</span> {doc.type}
                  </p>
                  {doc.url && (
                    <p className="text-muted-foreground">
                      <span className="font-medium">Document URL:</span>{" "}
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
  );
};
