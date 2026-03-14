import { PieChart, ChevronDown, ChevronUp } from "lucide-react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/investmentProfile.types";
import { TagBadge } from "./TagBadge";

interface PreferredAssetClassesProps {
  data: InvestmentProfileResponse;
  expanded: boolean;
  onToggle: () => void;
}

/**
 * Component displaying and managing preferred asset classes section
 */
export const PreferredAssetClasses: React.FC<PreferredAssetClassesProps> = ({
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
        <PieChart className="w-5 h-5 text-blue-500" />
        <span className="font-semibold text-foreground">
          Preferred Asset Classes
        </span>
        <span className="text-xs text-muted-foreground">
          ({data.preferred_asset_classes?.length || 0})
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
        {data.preferred_asset_classes?.length ? (
          <div className="flex flex-wrap gap-2">
            {data.preferred_asset_classes.map((asset, idx) => (
              <TagBadge key={idx} label={asset} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic">
            No asset classes specified
          </p>
        )}
      </div>
    )}
  </div>
);
