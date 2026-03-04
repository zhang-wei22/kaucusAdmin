import React from "react";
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
} from "lucide-react";

interface ContactCommunicationSectionProps {
  contact: Contact;
}

export const ContactCommunicationSection: React.FC<
  ContactCommunicationSectionProps
> = ({ contact }) => {
  const getContactMethodIcon = (method: string) => {
    switch (method) {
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
    <Card className="border-l-4 border-l-blue-500">
      <CardHeader className="pb-3">
        <CardTitle>Contact & Communication</CardTitle>
        <CardDescription>Address and communication preferences</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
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
      </CardContent>
    </Card>
  );
};
