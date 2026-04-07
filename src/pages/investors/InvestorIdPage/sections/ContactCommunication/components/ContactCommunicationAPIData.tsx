import React from "react";
import { ContactProfile } from "@/features/investorId/contacts/lib/contacts.types";
import { ContactDetails } from "./ContactDetails";
import { OfficeAddress } from "./OfficeAddress";
import { ContactPreferences } from "./ContactPreferences";
import { PrimaryContactInfo } from "./PrimaryContactInfo";

interface ContactCommunicationAPIDataProps {
  contactDetail: ContactProfile;
}

export const ContactCommunicationAPIData: React.FC<
  ContactCommunicationAPIDataProps
> = ({ contactDetail }) => {
  return (
    <>
      {/* Primary Contact Information */}
      <ContactDetails contactDetail={contactDetail} />

      {/* Office Address Section */}
      <OfficeAddress contactDetail={contactDetail} />

      {/* Preferences Section */}
      <ContactPreferences contactDetail={contactDetail} />

      {/* Primary Contact Person */}
      <PrimaryContactInfo contactDetail={contactDetail} />
    </>
  );
};
