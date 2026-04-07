import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CustomFieldsTags } from "../types";
import {
  Tag,
  Flag,
  FileText,
  Edit2,
  Trash2,
  ChevronDown,
  ChevronUp,
  Star,
} from "lucide-react";

interface CustomTagsSectionProps {
  customFields: CustomFieldsTags;
}

export const CustomTagsSection: React.FC<CustomTagsSectionProps> = ({
  customFields,
}) => {
  const [expandedSection, setExpandedSection] = useState<string | null>("tags");

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const getTagColor = (category: string) => {
    const colors: Record<string, string> = {
      "high-value":
        "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      "active-trader":
        "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      institutional:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      "retail-vip":
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      "new-client":
        "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
      "at-risk": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      "top-referrer":
        "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
      "compliance-watch":
        "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    };
    return colors[category] || colors["new-client"];
  };

  const getRiskColor = (level: string) => {
    const colors: Record<string, string> = {
      low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      medium:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      high: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    };
    return colors[level] || colors.medium;
  };

  return (
    <Card className="border-l-4 border-l-purple-500">
      <CardHeader className="pb-3">
        <CardTitle>Custom Tags & Red Flags</CardTitle>
        <CardDescription>
          Custom fields, tags, internal notes, and risk flags
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* VIP & Special Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              VIP Status
            </p>
            <div className="flex items-center gap-2">
              {customFields.vipStatus && (
                <>
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-foreground">
                    {customFields.vipStatus}
                  </span>
                </>
              )}
              {!customFields.vipStatus && (
                <span className="text-muted-foreground italic">
                  Standard Client
                </span>
              )}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Account Manager
            </p>
            <p className="font-semibold text-foreground">
              {customFields.accountManager || "Not assigned"}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("tags")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <Tag className="w-5 h-5" />
              <span className="font-semibold text-foreground">
                Tags ({customFields.tags.length})
              </span>
            </div>
            {expandedSection === "tags" ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "tags" && (
            <div className="p-4">
              <div className="flex flex-wrap gap-2">
                {customFields.tags.length > 0 ? (
                  customFields.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getTagColor(
                        tag,
                      )}`}
                    >
                      {tag.replace(/-/g, " ")}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    No tags assigned
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Internal Notes */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("notes")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5" />
              <span className="font-semibold text-foreground">
                Internal Notes ({customFields.internalNotes.length})
              </span>
            </div>
            {expandedSection === "notes" ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "notes" && (
            <div className="p-4 space-y-3">
              {customFields.internalNotes.length > 0 ? (
                customFields.internalNotes.map((note, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-border/50 bg-muted/20"
                  >
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <p className="font-medium text-foreground text-sm">
                        {note.author}
                      </p>
                      <span className="text-xs text-muted-foreground">
                        {new Date(note.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-foreground">{note.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground italic">
                  No notes added
                </p>
              )}
            </div>
          )}
        </div>

        {/* Red Flags */}
        {customFields.redFlags.length > 0 && (
          <div className="border-2 border-red-300 rounded-lg overflow-hidden bg-red-50/50 dark:bg-red-950/20">
            <button
              onClick={() => toggleSection("flags")}
              className="w-full p-4 flex items-center justify-between gap-3 bg-red-100/20 hover:bg-red-100/40 dark:bg-red-900/30 dark:hover:bg-red-900/50 transition-colors border-b border-red-300/50"
            >
              <div className="flex items-center gap-3">
                <Flag className="w-5 h-5 text-red-600 dark:text-red-400" />
                <span className="font-semibold text-red-900 dark:text-red-200">
                  Red Flags ({customFields.redFlags.length})
                </span>
              </div>
              {expandedSection === "flags" ? (
                <ChevronUp className="w-5 h-5 text-red-600 dark:text-red-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-red-600 dark:text-red-400" />
              )}
            </button>
            {expandedSection === "flags" && (
              <div className="p-4 space-y-3">
                {customFields.redFlags.map((flag, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border-l-4 border-l-red-500 bg-white dark:bg-slate-900"
                  >
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <p className="font-medium text-red-900 dark:text-red-200">
                        {flag.description}
                      </p>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getRiskColor(
                          flag.severity,
                        )}`}
                      >
                        {flag.severity.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex justify-between items-start gap-2 text-xs text-muted-foreground">
                      <span>
                        Added: {new Date(flag.flaggedDate).toLocaleDateString()}
                      </span>
                      <span>By: {flag.flaggedBy}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Custom Attributes */}
        {Object.keys(customFields.customAttributes).length > 0 && (
          <div className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection("attributes")}
              className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
            >
              <span className="font-semibold text-foreground">
                Custom Attributes (
                {Object.keys(customFields.customAttributes).length})
              </span>
              {expandedSection === "attributes" ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
            {expandedSection === "attributes" && (
              <div className="p-4 space-y-2">
                {Object.entries(customFields.customAttributes).map(
                  ([key, value], idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-muted/50 border border-border/50 flex justify-between items-start gap-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {key}
                        </p>
                        <p className="text-sm text-muted-foreground">{value}</p>
                      </div>
                      <div className="flex gap-1">
                        <button className="p-1 hover:bg-muted rounded">
                          <Edit2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                        </button>
                        <button className="p-1 hover:bg-muted rounded">
                          <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-500" />
                        </button>
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
