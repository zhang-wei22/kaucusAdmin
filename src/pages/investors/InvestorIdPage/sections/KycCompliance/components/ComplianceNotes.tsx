import React from "react";
import { FileText } from "lucide-react";
import { KycCompliance } from "../../../types";

interface ComplianceNotesProps {
  kyc: KycCompliance;
}

export const ComplianceNotes: React.FC<ComplianceNotesProps> = ({ kyc }) => {
  if (!kyc?.complianceNotes) {
    return null;
  }

  return (
    <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200/30 dark:bg-amber-950/20">
      <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
        <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
        Compliance Notes
      </h3>
      <p className="text-sm text-foreground leading-relaxed">
        {kyc.complianceNotes}
      </p>
    </div>
  );
};
