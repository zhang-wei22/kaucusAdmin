import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CommunicationAlerts } from "../types";
import {
  MessageSquare,
  Bell,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface CommunicationAlertsSectionProps {
  communication: CommunicationAlerts;
}

export const CommunicationAlertsSection: React.FC<
  CommunicationAlertsSectionProps
> = ({ communication }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "preferences",
  );

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <Card className="border-l-4 border-l-fuchsia-500">
      <CardHeader className="pb-3">
        <CardTitle>Communication & Alerts</CardTitle>
        <CardDescription>
          Contact history and notification settings
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Last Contact & Alerts Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-fuchsia-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Last Contact
              </span>
            </div>
            <p className="text-lg font-semibold text-foreground">
              {new Date(communication.lastContactDate).toLocaleDateString()}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Bell className="w-5 h-5 text-fuchsia-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Alerts Status
              </span>
            </div>
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                communication.alertsEnabled
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
              }`}
            >
              {communication.alertsEnabled ? "Enabled" : "Disabled"}
            </span>
          </div>
        </div>

        {/* Contact Notes */}
        {communication.contactNotes.length > 0 && (
          <div className="p-4 rounded-lg bg-fuchsia-50/50 border border-fuchsia-200/30 dark:bg-fuchsia-950/20">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-fuchsia-600 dark:text-fuchsia-400" />
              Recent Contact Notes
            </h3>
            <div className="space-y-2">
              {communication.contactNotes.slice(0, 3).map((note, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-white/50 dark:bg-black/20 text-sm"
                >
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <p className="font-medium text-foreground">
                      {note.contactedBy}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {note.method}
                    </span>
                  </div>
                  <p className="text-sm text-foreground">{note.note}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(note.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alert Types */}
        {communication.alertTypes.length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-2">Alert Types</h3>
            <div className="flex flex-wrap gap-2">
              {communication.alertTypes.map((alert, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                >
                  {alert}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Subscribed Updates */}
        {communication.subscribedUpdates.length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-2">
              Subscribed Updates
            </h3>
            <div className="flex flex-wrap gap-2">
              {communication.subscribedUpdates.map((update, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                >
                  {update}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Communication Preferences */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("preferences")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <span className="font-semibold text-foreground">
              Communication Preferences
            </span>
            {expandedSection === "preferences" ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "preferences" && (
            <div className="p-4 space-y-2">
              {communication.communicationPreferences.map((pref, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg border border-border/50 text-sm"
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-foreground">{pref.type}</p>
                    {pref.enabled ? (
                      <span className="text-xs font-medium text-green-600 dark:text-green-400">
                        Active
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        Inactive
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {pref.frequency} via {pref.channel}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
