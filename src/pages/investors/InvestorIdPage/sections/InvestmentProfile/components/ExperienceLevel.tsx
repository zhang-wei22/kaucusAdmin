import { BookOpen, DollarSign } from "lucide-react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/InvestmentProfile.types";
import { TagBadge } from "./TagBadge";
import {
  getExperienceLevelColor,
  formatCurrency,
} from "../utils/investmentProfileUtils";

interface ExperienceLevelProps {
  data: InvestmentProfileResponse;
}

/**
 * Component displaying investor's experience level and minimum investment
 */
export const ExperienceLevel: React.FC<ExperienceLevelProps> = ({ data }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {/* Experience Level */}
    <div className="p-4 rounded-lg bg-muted/50 border border-border">
      <div className="flex items-center gap-2 mb-2">
        <BookOpen className="w-5 h-5 text-muted-foreground" />
        <span className="text-sm font-medium text-muted-foreground">
          Experience Level
        </span>
      </div>
      <div
        className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getExperienceLevelColor(
          data.experience_level?.toLowerCase() || "beginner",
        )}`}
      >
        {data.experience_level?.charAt(0).toUpperCase() +
          data.experience_level?.slice(1).toLowerCase()}
      </div>
    </div>

    {/* Minimum Investment */}
    <div className="p-4 rounded-lg bg-muted/50 border border-border">
      <div className="flex items-center gap-2 mb-2">
        <DollarSign className="w-5 h-5 text-green-500" />
        <span className="text-sm font-medium text-muted-foreground">
          Minimum Investment
        </span>
      </div>
      <p className="text-lg font-bold text-foreground">
        ₦{formatCurrency(data.minimum_investment)}
      </p>
    </div>
  </div>
);
