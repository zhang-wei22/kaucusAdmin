import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DocumentsLegal, Document as DocumentType } from "../types";
import { FileText, CheckCircle } from "lucide-react";

interface DocumentsLegalSectionProps {
  documents: DocumentsLegal;
}

interface DocumentCardProps {
  doc: DocumentType;
  title: string;
  getStatusColor: (status: string) => string;
}

const DocumentCard: React.FC<DocumentCardProps> = ({
  doc,
  title,
  getStatusColor,
}) => (
  <div className="p-4 rounded-lg border border-border">
    <div className="flex items-start justify-between gap-2 mb-2">
      <div className="flex items-start gap-2 flex-1">
        <FileText className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground">{title}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {new Date(doc.uploadDate).toLocaleDateString()}
          </p>
        </div>
      </div>
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 ${getStatusColor(
          doc.status,
        )}`}
      >
        {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
      </span>
    </div>
    {doc.expiryDate && (
      <p className="text-xs text-muted-foreground">
        Expires: {new Date(doc.expiryDate).toLocaleDateString()}
      </p>
    )}
  </div>
);

export const DocumentsLegalSection: React.FC<DocumentsLegalSectionProps> = ({
  documents,
}) => {
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      signed:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      pending:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      verified:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    };
    return colors[status] || colors.pending;
  };

  return (
    <Card className="border-l-4 border-l-slate-500">
      <CardHeader className="pb-3">
        <CardTitle>Documents & Legal</CardTitle>
        <CardDescription>
          Agreements, policies, and legal documentation
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Primary Documents */}
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground">Primary Documents</h3>
          <DocumentCard
            doc={documents.investorAgreement}
            title="Investor Agreement"
            getStatusColor={getStatusColor}
          />
          <DocumentCard
            doc={documents.termsAndConditions}
            title="Terms & Conditions"
            getStatusColor={getStatusColor}
          />
          <DocumentCard
            doc={documents.privacyPolicy}
            title="Privacy Policy"
            getStatusColor={getStatusColor}
          />
        </div>

        {/* Uploaded Documents */}
        {documents.uploadedDocuments.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">
              Uploaded Documents
            </h3>
            <div className="space-y-2">
              {documents.uploadedDocuments.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  doc={doc}
                  title={doc.name}
                  getStatusColor={getStatusColor}
                />
              ))}
            </div>
          </div>
        )}

        {/* Amendments */}
        {documents.amendments.length > 0 && (
          <div className="p-4 rounded-lg bg-slate-50/50 border border-slate-200/30 dark:bg-slate-950/20">
            <h3 className="font-semibold text-foreground mb-3">
              Document Amendments
            </h3>
            <div className="space-y-2">
              {documents.amendments.map((amd) => (
                <div
                  key={amd.id}
                  className="p-3 rounded-lg bg-white/50 dark:bg-black/20 text-sm"
                >
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <p className="font-medium text-foreground">
                      {new Date(amd.date).toLocaleDateString()}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      Approved by {amd.approvedBy}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Changes: {amd.changedFields.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Digital Signatures */}
        {documents.digitalSignatures.length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              Digital Signatures
            </h3>
            <div className="space-y-2">
              {documents.digitalSignatures.map((sig) => (
                <div
                  key={sig.id}
                  className="p-3 rounded-lg border border-border text-sm"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-medium text-foreground">
                        Signed by {sig.signedBy}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(sig.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
