import { TrendingUp } from "lucide-react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/investmentProfile.types";

interface RiskToleranceProps {
  data: InvestmentProfileResponse;
}

/**
 * Component displaying investor's risk tolerance level
 */
export const RiskTolerance: React.FC<RiskToleranceProps> = ({ data }) => (
  <div className="p-4 rounded-lg bg-orange-50/50 border border-orange-200/30 dark:bg-orange-950/20">
    <div className="flex items-center gap-2 mb-2">
      <TrendingUp className="w-5 h-5 text-orange-600 dark:text-orange-400" />
      <span className="text-sm font-medium text-muted-foreground">
        Risk Tolerance Level
      </span>
    </div>
    <p className="text-base text-foreground leading-relaxed">
      {data.risk_tolerance_level || "Not Available"}
    </p>
  </div>
);
