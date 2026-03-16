import React from "react";
import { AlertCircle } from "lucide-react";

export const ContactCommunicationNoMemberId: React.FC = () => {
  return (
    <div className="p-4 rounded-lg bg-muted/50 border border-border text-center">
      <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
      <p className="text-sm text-muted-foreground">No investor ID provided</p>
    </div>
  );
};
