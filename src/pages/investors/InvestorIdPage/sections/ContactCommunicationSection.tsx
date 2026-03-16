import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useContactCommunication } from "./ContactCommunication/hooks/useContactCommunication";
import {
  ContactCommunicationLoading,
  ContactCommunicationError,
  ContactCommunicationNoMemberId,
  ContactCommunicationAPIData,
} from "./ContactCommunication/components";

interface ContactCommunicationSectionProps {
  memberId?: number;
}

export const ContactCommunicationSection: React.FC<
  ContactCommunicationSectionProps
> = ({ memberId }) => {
  const { contactDetail, loading, error, sectionRef } =
    useContactCommunication(memberId);

  return (
    <Card ref={sectionRef} className="border-l-4 border-l-blue-500">
      <CardHeader className="pb-3">
        <CardTitle>Contact & Communication</CardTitle>
        <CardDescription>Address and communication preferences</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* API Data Section */}
        {memberId ? (
          loading ? (
            <ContactCommunicationLoading />
          ) : error ? (
            <ContactCommunicationError error={error} />
          ) : contactDetail ? (
            <ContactCommunicationAPIData contactDetail={contactDetail} />
          ) : null
        ) : (
          <ContactCommunicationNoMemberId />
        )}
      </CardContent>
    </Card>
  );
};
