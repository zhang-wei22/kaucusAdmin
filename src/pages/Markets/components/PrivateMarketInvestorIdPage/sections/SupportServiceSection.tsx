import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SupportService } from "../types";
import {
  MessageCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface SupportServiceSectionProps {
  support: SupportService;
}

export const SupportServiceSection: React.FC<SupportServiceSectionProps> = ({
  support,
}) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "current",
  );

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const getTicketStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      open: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      in_progress:
        "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      resolved:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      closed: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
    };
    return colors[status] || colors.open;
  };

  return (
    <Card className="border-l-4 border-l-orange-500">
      <CardHeader className="pb-3">
        <CardTitle>Support & Service</CardTitle>
        <CardDescription>Support tickets and service status</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* SLA & Onboarding Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              SLA Status
            </p>
            <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              {support.slaStatus}
            </span>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Escalation Status
            </p>
            <p className="text-lg font-semibold text-foreground">
              {support.escalationStatus}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Onboarding
            </p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${support.onboardingCompletion}%` }}
                />
              </div>
              <span className="text-lg font-semibold text-foreground">
                {support.onboardingCompletion}%
              </span>
            </div>
          </div>
        </div>

        {/* Current Tickets */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("current")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="w-5 h-5" />
              <span className="font-semibold text-foreground">
                Current Tickets ({support.currentTickets.length})
              </span>
            </div>
            {expandedSection === "current" ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "current" && (
            <div className="p-4 space-y-2">
              {support.currentTickets.length > 0 ? (
                support.currentTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="p-3 rounded-lg border border-border/50"
                  >
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <p className="font-medium text-foreground">
                        {ticket.subject}
                      </p>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getTicketStatusColor(
                          ticket.status,
                        )}`}
                      >
                        {ticket.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Created:{" "}
                      {new Date(ticket.createdDate).toLocaleDateString()} •
                      Priority: {ticket.priority}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">
                  No open tickets
                </p>
              )}
            </div>
          )}
        </div>

        {/* Ticket History */}
        {support.ticketHistory.length > 0 && (
          <div className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection("history")}
              className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <span className="font-semibold text-foreground">
                Ticket History ({support.ticketHistory.length})
              </span>
              {expandedSection === "history" ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
            {expandedSection === "history" && (
              <div className="p-4 space-y-2">
                {support.ticketHistory.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="p-3 rounded-lg border border-border/50 text-sm"
                  >
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <p className="font-medium text-foreground">
                        {ticket.subject}
                      </p>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getTicketStatusColor(
                          ticket.status,
                        )}`}
                      >
                        {ticket.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Created:{" "}
                      {new Date(ticket.createdDate).toLocaleDateString()} •
                      {ticket.resolvedDate &&
                        ` Resolved: ${new Date(
                          ticket.resolvedDate,
                        ).toLocaleDateString()}`}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Service Issues */}
        {support.serviceIssues.length > 0 && (
          <div className="p-4 rounded-lg border-2 border-orange-300 bg-orange-50/50 dark:bg-orange-950/20">
            <h3 className="font-semibold text-orange-900 dark:text-orange-200 mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Active Service Issues
            </h3>
            <div className="space-y-2">
              {support.serviceIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="text-sm text-orange-800 dark:text-orange-200"
                >
                  <p className="font-medium">{issue.description}</p>
                  <p className="text-xs mt-1">
                    Impact:{" "}
                    {issue.impact.charAt(0).toUpperCase() +
                      issue.impact.slice(1)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
