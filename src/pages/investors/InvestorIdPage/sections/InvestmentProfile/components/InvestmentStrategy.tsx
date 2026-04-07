import { Layers, ChevronDown, ChevronUp } from "lucide-react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/InvestmentProfile.types";
import { TagBadge } from "./TagBadge";

interface InvestmentStrategyProps {
  data: InvestmentProfileResponse;
  expanded: boolean;
  onToggle: () => void;
}

/**
 * Component displaying and managing investment strategy section
 */
export const InvestmentStrategy: React.FC<InvestmentStrategyProps> = ({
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
        <Layers className="w-5 h-5 text-purple-500" />
        <span className="font-semibold text-foreground">
          Investment Strategy
        </span>
        <span className="text-xs text-muted-foreground">
          ({data.investment_strategy?.length || 0})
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
        {data.investment_strategy?.length ? (
          <div className="flex flex-wrap gap-2">
            {data.investment_strategy.map((strategy, idx) => (
              <TagBadge key={idx} label={strategy} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic">
            No strategy specified
          </p>
        )}
      </div>
    )}
  </div>
);
