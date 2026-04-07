import React from "react";
import { MapPin, Globe } from "lucide-react";
import { ContactProfile } from "@/features/investorId/contacts/lib/contacts.types";

interface OfficeAddressProps {
  contactDetail: ContactProfile;
}

export const OfficeAddress: React.FC<OfficeAddressProps> = ({
  contactDetail,
}) => {
  return (
    <div className="p-4 rounded-lg bg-muted/50 border border-border">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="w-5 h-5 text-red-500" />
        <span className="text-sm font-medium text-muted-foreground">
          Office Address
        </span>
      </div>
      <div className="space-y-1 text-foreground">
        <p className="font-semibold">
          {contactDetail.office_address || "Not Available"}
        </p>
        <p className="text-sm text-muted-foreground">
          {contactDetail.state} {contactDetail.country}
        </p>
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          <Globe className="w-4 h-4" />
          {contactDetail.country || "Not Available"}
        </p>
      </div>
    </div>
  );
};
