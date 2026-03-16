import React from "react";
import { User } from "lucide-react";
import { ContactProfile } from "@/features/investorId/contacts/lib/contacts.types";
import { getContactMethodIcon } from "../utils/contactUtils";

interface ContactPreferencesProps {
  contactDetail: ContactProfile;
}

export const ContactPreferences: React.FC<ContactPreferencesProps> = ({
  contactDetail,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Preferred Contact Method */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <div className="flex items-center gap-2 mb-2">
          {getContactMethodIcon(contactDetail.preferred_contact_method)}
          <span className="text-sm font-medium text-muted-foreground">
            Preferred Contact Method
          </span>
        </div>
        <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
          {(contactDetail.preferred_contact_method || "email")
            .charAt(0)
            .toUpperCase() +
            (contactDetail.preferred_contact_method || "email").slice(1)}
        </div>
      </div>

      {/* Role */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <div className="flex items-center gap-2 mb-2">
          <User className="w-5 h-5 text-orange-500" />
          <span className="text-sm font-medium text-muted-foreground">
            Role
          </span>
        </div>
        <p className="text-base font-semibold text-foreground">
          {contactDetail.role || "Not Available"}
        </p>
      </div>
    </div>
  );
};
