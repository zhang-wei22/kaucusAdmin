import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/investmentProfile.types";
import { ExperienceLevel } from "./ExperienceLevel";
import { RiskTolerance } from "./RiskTolerance";
import { MaximumExposure } from "./MaximumExposure";
import { InvestmentObjectives } from "./InvestmentObjectives";
import { PreferredAssetClasses } from "./PreferredAssetClasses";
import { InvestmentStrategy } from "./InvestmentStrategy";
import { SectorPreferences } from "./SectorPreferences";
import { GeographicPreferences } from "./GeographicPreferences";

interface InvestmentProfileAPIDataProps {
  data: InvestmentProfileResponse;
  expandedSection: string | null;
  onToggleSection: (section: string) => void;
}

/**
 * Component displaying investment profile data from API
 * Combines all sub-components for a complete view
 */
export const InvestmentProfileAPIData: React.FC<
  InvestmentProfileAPIDataProps
> = ({ data, expandedSection, onToggleSection }) => (
  <>
    <ExperienceLevel data={data} />
    <RiskTolerance data={data} />
    <InvestmentObjectives
      data={data}
      expanded={expandedSection === "objectives"}
      onToggle={() => onToggleSection("objectives")}
    />
    <PreferredAssetClasses
      data={data}
      expanded={expandedSection === "assetClasses"}
      onToggle={() => onToggleSection("assetClasses")}
    />
    <InvestmentStrategy
      data={data}
      expanded={expandedSection === "strategy"}
      onToggle={() => onToggleSection("strategy")}
    />
    <SectorPreferences
      data={data}
      expanded={expandedSection === "sectors"}
      onToggle={() => onToggleSection("sectors")}
    />
    <GeographicPreferences
      data={data}
      expanded={expandedSection === "geographic"}
      onToggle={() => onToggleSection("geographic")}
    />
    <MaximumExposure data={data} />
  </>
);
