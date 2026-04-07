import React from "react";
import { Mail, Phone, Clock } from "lucide-react";
import { ContactProfile } from "@/features/investorId/contacts/lib/contacts.types";

interface ContactDetailsProps {
  contactDetail: ContactProfile;
}

export const ContactDetails: React.FC<ContactDetailsProps> = ({
  contactDetail,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Email */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border hover:bg-muted/70 transition-colors">
        <div className="flex items-center gap-2 mb-2">
          <Mail className="w-5 h-5 text-blue-500" />
          <span className="text-sm font-medium text-muted-foreground">
            Email
          </span>
        </div>
        <p className="text-base font-semibold text-foreground break-all">
          {contactDetail.email || "Not Available"}
        </p>
      </div>

      {/* Primary Phone */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border hover:bg-muted/70 transition-colors">
        <div className="flex items-center gap-2 mb-2">
          <Phone className="w-5 h-5 text-green-500" />
          <span className="text-sm font-medium text-muted-foreground">
            Primary Phone
          </span>
        </div>
        <p className="text-base font-semibold text-foreground">
          {contactDetail.primary_phone || "Not Available"}
        </p>
      </div>

      {/* Secondary Phone */}
      {contactDetail.secondary_phone && (
        <div className="p-4 rounded-lg bg-muted/50 border border-border hover:bg-muted/70 transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <Phone className="w-5 h-5 text-green-500" />
            <span className="text-sm font-medium text-muted-foreground">
              Secondary Phone
            </span>
          </div>
          <p className="text-base font-semibold text-foreground">
            {contactDetail.secondary_phone}
          </p>
        </div>
      )}

      {/* Timezone */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border hover:bg-muted/70 transition-colors">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-5 h-5 text-purple-500" />
          <span className="text-sm font-medium text-muted-foreground">
            Timezone
          </span>
        </div>
        <p className="text-base font-semibold text-foreground">
          {contactDetail.timezone || "Not Available"}
        </p>
      </div>
    </div>
  );
};
