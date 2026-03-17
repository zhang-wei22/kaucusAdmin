import { Target, ChevronDown, ChevronUp } from "lucide-react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/InvestmentProfile.types";
import { TagBadge } from "./TagBadge";

interface InvestmentObjectivesProps {
  data: InvestmentProfileResponse;
  expanded: boolean;
  onToggle: () => void;
}

/**
 * Component displaying and managing investment objectives section
 */
export const InvestmentObjectives: React.FC<InvestmentObjectivesProps> = ({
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
        <Target className="w-5 h-5 text-primary" />
        <span className="font-semibold text-foreground">
          Investment Objectives
        </span>
        <span className="text-xs text-muted-foreground">
          ({data.investment_objectives?.length || 0})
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
        {data.investment_objectives?.length ? (
          <div className="flex flex-wrap gap-2">
            {data.investment_objectives.map((obj, idx) => (
              <TagBadge key={idx} label={obj} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic">
            No objectives specified
          </p>
        )}
      </div>
    )}
  </div>
);
