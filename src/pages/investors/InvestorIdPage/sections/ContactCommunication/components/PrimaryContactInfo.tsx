import React from "react";
import { Mail, Phone } from "lucide-react";
import { ContactProfile } from "@/features/investorId/contacts/lib/contacts.types";
import { User } from "lucide-react";

interface PrimaryContactInfoProps {
  contactDetail: ContactProfile;
}

export const PrimaryContactInfo: React.FC<PrimaryContactInfoProps> = ({
  contactDetail,
}) => {
  return (
    <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/5 to-blue-400/5 border border-blue-200/30">
      <div className="flex items-center gap-2 mb-2">
        <User className="w-5 h-5 text-blue-500" />
        <span className="text-sm font-medium text-muted-foreground">
          Primary Contact Person
        </span>
      </div>
      <p className="text-lg font-semibold text-foreground">
        {contactDetail.primary_contact_name || "Not Available"}
      </p>
      <p className="text-sm text-muted-foreground mt-1">
        {contactDetail.primary_contact_role || "Not Available"}
      </p>
      {contactDetail.primary_contact_email && (
        <p className="text-sm text-muted-foreground flex items-center gap-2 mt-2">
          <Mail className="w-4 h-4" />
          {contactDetail.primary_contact_email}
        </p>
      )}
      {contactDetail.primary_contact_phone && (
        <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
          <Phone className="w-4 h-4" />
          {contactDetail.primary_contact_phone}
        </p>
      )}
    </div>
  );
};
