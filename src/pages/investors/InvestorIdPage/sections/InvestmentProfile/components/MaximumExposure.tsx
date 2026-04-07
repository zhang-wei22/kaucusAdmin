import { DollarSign } from "lucide-react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/InvestmentProfile.types";
import { formatCurrency } from "../utils/investmentProfileUtils";

interface MaximumExposureProps {
  data: InvestmentProfileResponse;
}

/**
 * Component displaying investor's maximum investment exposure limit
 */
export const MaximumExposure: React.FC<MaximumExposureProps> = ({ data }) => (
  <div className="p-4 rounded-lg bg-red-50/50 border border-red-200/30 dark:bg-red-950/20">
    <div className="flex items-center gap-2 mb-2">
      <DollarSign className="w-5 h-5 text-red-600 dark:text-red-400" />
      <span className="text-sm font-medium text-muted-foreground">
        Maximum Investment Exposure
      </span>
    </div>
    <p className="text-lg font-bold text-foreground">
      ₦{formatCurrency(data.maximum_investment_exposure)}
    </p>
    <p className="text-xs text-muted-foreground mt-2">
      Maximum single investment or portfolio concentration limit
    </p>
  </div>
);
