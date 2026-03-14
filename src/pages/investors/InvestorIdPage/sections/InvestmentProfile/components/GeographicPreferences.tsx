import { Globe, ChevronDown, ChevronUp } from "lucide-react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/investmentProfile.types";
import { TagBadge } from "./TagBadge";

interface GeographicPreferencesProps {
  data: InvestmentProfileResponse;
  expanded: boolean;
  onToggle: () => void;
}

/**
 * Component displaying and managing geographic preferences section
 */
export const GeographicPreferences: React.FC<GeographicPreferencesProps> = ({
  data,
  expanded,
  onToggle,
}) => (
  <div className="border border-border rounded-lg overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
    >
      <div className="flex items-center gap-3">
        <Globe className="w-5 h-5 text-cyan-500" />
        <span className="font-semibold text-foreground">
          Geographic Preferences
        </span>
        <span className="text-xs text-muted-foreground">
          ({data.geographic_preferences?.length || 0})
        </span>
      </div>
      {expanded ? (
        <ChevronUp className="w-5 h-5 text-muted-foreground" />
      ) : (
        <ChevronDown className="w-5 h-5 text-muted-foreground" />
      )}
    </button>
    {expanded && (
      <div className="p-4 space-y-2">
        {data.geographic_preferences?.length ? (
          <div className="flex flex-wrap gap-2">
            {data.geographic_preferences.map((geo, idx) => (
              <TagBadge key={idx} label={geo} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic">
            No geographic preferences specified
          </p>
        )}
      </div>
    )}
  </div>
);
