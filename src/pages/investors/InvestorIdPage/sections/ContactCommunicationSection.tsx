import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Contact } from "../types";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Clock,
  User,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import { ContactProfile } from "@/features/investorId/contacts/lib/contacts.types";
import { CONTACT } from "@/features/investorId/contacts/lib/Contactsapi";
import { Shimmer } from "@/components/ui/shimmer";

interface ContactCommunicationSectionProps {
  contact: Contact;
  memberId?: number;
}

export const ContactCommunicationSection: React.FC<
  ContactCommunicationSectionProps
> = ({ contact, memberId }) => {
  const [contactDetail, setContactDetail] = useState<ContactProfile | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  // Lazy load API data when section becomes visible
  useEffect(() => {
    if (!memberId || fetchedRef.current) return;

    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    let mounted = true;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting && !fetchedRef.current && mounted) {
          fetchedRef.current = true;
          setLoading(true);
          setError(null);

          try {
            const data = await CONTACT(memberId);

            if (mounted) {
              if (data && data.data) {
                setContactDetail(data.data);
              } else {
                setError("No contact data found for this investor");
              }
            }
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          } catch (err) {
            if (mounted) {
              setError("Failed to fetch contact information");
            }
          } finally {
            if (mounted) {
              setLoading(false);
            }
          }
        }
      },
      { threshold: 0.9 },
    );

    observer.observe(sectionElement);

    return () => {
      mounted = false;
      observer.unobserve(sectionElement);
    };
  }, [memberId]);

  const getContactMethodIcon = (method: string) => {
    switch (method?.toLowerCase()) {
      case "email":
        return <Mail className="w-4 h-4" />;
      case "phone":
        return <Phone className="w-4 h-4" />;
      case "portal":
        return <MessageSquare className="w-4 h-4" />;
      default:
        return <Mail className="w-4 h-4" />;
    }
  };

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
            // Skeleton Loading State
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg bg-muted/50 border border-border"
                  >
                    <div className="space-y-3">
                      <Shimmer className="h-4 w-32" />
                      <Shimmer className="h-6 w-48" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
                <Shimmer className="h-4 w-32" />
                <Shimmer className="h-6 w-64" />
                <Shimmer className="h-4 w-48" />
              </div>
            </div>
          ) : error ? (
            <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200/30 dark:bg-amber-950/20">
              <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                No Contact Data Available
              </h3>
              <p className="text-sm text-muted-foreground">{error}</p>
            </div>
          ) : contactDetail ? (
            <>
              {/* Primary Contact Information */}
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

              {/* Office Address Section */}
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

              {/* Preferences Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Preferred Contact Method */}
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    {getContactMethodIcon(
                      contactDetail.preferred_contact_method,
                    )}
                    <span className="text-sm font-medium text-muted-foreground">
                      Preferred Contact Method
                    </span>
                  </div>
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                    {(contactDetail.preferred_contact_method || "email")
                      .charAt(0)
                      .toUpperCase() +
                      (contactDetail.preferred_contact_method || "email").slice(
                        1,
                      )}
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

              {/* Primary Contact Person */}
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
            </>
          ) : null
        ) : (
          <div className="p-4 rounded-lg bg-muted/50 border border-border text-center">
            <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              No investor ID provided
            </p>
          </div>
        )}

        {/* Fallback to Dummy Data if API not loaded */}
        {!contactDetail && !loading && !error && (
          <>
            {/* Primary Contact Section */}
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
                  {contact.email}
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
                  {contact.primaryPhone}
                </p>
              </div>

              {/* Secondary Phone */}
              {contact.secondaryPhone && (
                <div className="p-4 rounded-lg bg-muted/50 border border-border hover:bg-muted/70 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-muted-foreground">
                      Secondary Phone
                    </span>
                  </div>
                  <p className="text-base font-semibold text-foreground">
                    {contact.secondaryPhone}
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
                  {contact.timezone}
                </p>
              </div>
            </div>

            {/* Office Address Section */}
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-5 h-5 text-red-500" />
                <span className="text-sm font-medium text-muted-foreground">
                  Office Address
                </span>
              </div>
              <div className="space-y-1 text-foreground">
                <p className="font-semibold">{contact.officeAddress}</p>
                <p className="text-sm text-muted-foreground">
                  {contact.city}, {contact.state} {contact.postalCode}
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  {contact.country}
                </p>
              </div>
            </div>

            {/* Preferences Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Preferred Contact Method */}
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  {getContactMethodIcon(contact.preferredContactMethod)}
                  <span className="text-sm font-medium text-muted-foreground">
                    Preferred Contact Method
                  </span>
                </div>
                <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                  {contact.preferredContactMethod.charAt(0).toUpperCase() +
                    contact.preferredContactMethod.slice(1)}
                </div>
              </div>

              {/* Primary Contact Person Role */}
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-5 h-5 text-orange-500" />
                  <span className="text-sm font-medium text-muted-foreground">
                    Role
                  </span>
                </div>
                <p className="text-base font-semibold text-foreground">
                  {contact.primaryContactRole}
                </p>
              </div>
            </div>

            {/* Primary Contact Person */}
            <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/5 to-blue-400/5 border border-blue-200/30">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium text-muted-foreground">
                  Primary Contact Person
                </span>
              </div>
              <p className="text-lg font-semibold text-foreground">
                {contact.primaryContactPerson}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {contact.primaryContactRole}
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
