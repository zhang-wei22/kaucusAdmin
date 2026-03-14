import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";import { InvestmentProfile } from "../types";
import { useInvestmentProfile } from "./InvestmentProfile/hooks/useInvestmentProfile";
import { useExpandedSection } from "./InvestmentProfile/hooks/useExpandedSection";
import { InvestmentProfileLoading } from "./InvestmentProfile/components/InvestmentProfileLoading";
import { InvestmentProfileError } from "./InvestmentProfile/components/InvestmentProfileError";
import { InvestmentProfileAPIData } from "./InvestmentProfile/components/InvestmentProfileAPIData";
import { EmptyState } from "./InvestmentProfile/components/EmptyState";
import { NoInvestorIdPlaceholder } from "./InvestmentProfile/components/NoInvestorIdPlaceholder";

interface InvestmentProfileSectionProps {
  investment: InvestmentProfile;
  memberId?: number;
}

/**
 * Main Investment Profile Section Component
 *
 * Features:
 * - Lazy loads investment profile data when section is visible
 * - Shows skeleton loading state while fetching
 * - Displays error state if API call fails
 * - Shows API data if available, otherwise shows empty state
 * - Expandable sections for different investment categories
 */
export const InvestmentProfileSection: React.FC<
  InvestmentProfileSectionProps
> = ({ memberId }) => {
  const { data, loading, error, sectionRef } = useInvestmentProfile(memberId);
  const { expandedSection, toggleSection } = useExpandedSection();

  return (
    <Card ref={sectionRef} className="border-l-4 border-l-amber-500">
      <CardHeader className="pb-3">
        <CardTitle>Investment Profile & Preferences</CardTitle>
        <CardDescription>
          Investment objectives, preferences, and risk parameters
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Render API data if memberId is provided */}
        {memberId ? (
          loading ? (
            <InvestmentProfileLoading />
          ) : error ? (
            <InvestmentProfileError error={error} />
          ) : data ? (
            <InvestmentProfileAPIData
              data={data}
              expandedSection={expandedSection}
              onToggleSection={toggleSection}
            />
          ) : (
            <EmptyState />
          )
        ) : (
          <NoInvestorIdPlaceholder />
        )}
      </CardContent>
    </Card>
  );
};
