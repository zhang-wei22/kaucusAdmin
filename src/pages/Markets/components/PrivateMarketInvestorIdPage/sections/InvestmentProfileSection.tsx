import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InvestmentProfile } from "../types";
import {
  TrendingUp,
  Target,
  BookOpen,
  Layers,
  Globe,
  DollarSign,
  PieChart,
  ChevronDown,
  ChevronUp,
  Tag,
} from "lucide-react";

interface InvestmentProfileSectionProps {
  investment: InvestmentProfile;
}

export const InvestmentProfileSection: React.FC<
  InvestmentProfileSectionProps
> = ({ investment }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "objectives",
  );

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const getExperienceLevelColor = (level: string) => {
    const colors: Record<string, string> = {
      beginner: "bg-blue-100 text-blue-800 border-blue-300",
      intermediate: "bg-yellow-100 text-yellow-800 border-yellow-300",
      advanced: "bg-green-100 text-green-800 border-green-300",
    };
    return colors[level] || colors.beginner;
  };

  const TagBadge = ({ label }: { label: string }) => (
    <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 inline-flex items-center gap-1">
      <Tag className="w-3 h-3" />
      {label}
    </span>
  );

  return (
    <Card className="border-l-4 border-l-amber-500">
      <CardHeader className="pb-3">
        <CardTitle>Investment Profile & Preferences</CardTitle>
        <CardDescription>
          Investment objectives, preferences, and risk parameters
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Experience Level & Risk Tolerance */}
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
                investment.experienceLevel,
              )}`}
            >
              {investment.experienceLevel.charAt(0).toUpperCase() +
                investment.experienceLevel.slice(1)}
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
              ₦{investment.minimumInvestmentAmount.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Risk Tolerance */}
        <div className="p-4 rounded-lg bg-orange-50/50 border border-orange-200/30 dark:bg-orange-950/20">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            <span className="text-sm font-medium text-muted-foreground">
              Risk Tolerance Level
            </span>
          </div>
          <p className="text-base text-foreground leading-relaxed">
            {investment.riskToleranceLevel}
          </p>
        </div>

        {/* Investment Objectives */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("objectives")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-primary" />
              <span className="font-semibold text-foreground">
                Investment Objectives
              </span>
              <span className="text-xs text-muted-foreground">
                ({investment.investmentObjectives.length})
              </span>
            </div>
            {expandedSection === "objectives" ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          {expandedSection === "objectives" && (
            <div className="p-4 space-y-2">
              {investment.investmentObjectives.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {investment.investmentObjectives.map((obj, idx) => (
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

        {/* Preferred Asset Classes */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("assetClasses")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <PieChart className="w-5 h-5 text-blue-500" />
              <span className="font-semibold text-foreground">
                Preferred Asset Classes
              </span>
              <span className="text-xs text-muted-foreground">
                ({investment.preferredAssetClasses.length})
              </span>
            </div>
            {expandedSection === "assetClasses" ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          {expandedSection === "assetClasses" && (
            <div className="p-4 space-y-2">
              {investment.preferredAssetClasses.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {investment.preferredAssetClasses.map((asset, idx) => (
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

        {/* Investment Strategy */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("strategy")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-purple-500" />
              <span className="font-semibold text-foreground">
                Investment Strategy
              </span>
              <span className="text-xs text-muted-foreground">
                ({investment.investmentStrategy.length})
              </span>
            </div>
            {expandedSection === "strategy" ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          {expandedSection === "strategy" && (
            <div className="p-4 space-y-2">
              {investment.investmentStrategy.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {investment.investmentStrategy.map((strategy, idx) => (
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

        {/* Sector Preferences */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("sectors")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <span className="font-semibold text-foreground">
                Sector Preferences
              </span>
              <span className="text-xs text-muted-foreground">
                ({investment.sectorPreferences.length})
              </span>
            </div>
            {expandedSection === "sectors" ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          {expandedSection === "sectors" && (
            <div className="p-4 space-y-2">
              {investment.sectorPreferences.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {investment.sectorPreferences.map((sector, idx) => (
                    <TagBadge key={idx} label={sector} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground italic">
                  No sector preferences specified
                </p>
              )}
            </div>
          )}
        </div>

        {/* Geographic Preferences */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("geographic")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-cyan-500" />
              <span className="font-semibold text-foreground">
                Geographic Preferences
              </span>
              <span className="text-xs text-muted-foreground">
                ({investment.geographicPreferences.length})
              </span>
            </div>
            {expandedSection === "geographic" ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
          {expandedSection === "geographic" && (
            <div className="p-4 space-y-2">
              {investment.geographicPreferences.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {investment.geographicPreferences.map((geo, idx) => (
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

        {/* Investment Exposure Limit */}
        <div className="p-4 rounded-lg bg-red-50/50 border border-red-200/30 dark:bg-red-950/20">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-red-600 dark:text-red-400" />
            <span className="text-sm font-medium text-muted-foreground">
              Maximum Investment Exposure
            </span>
          </div>
          <p className="text-lg font-bold text-foreground">
            ₦{investment.maximumInvestmentExposure.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Maximum single investment or portfolio concentration limit
          </p>
        </div>

        {/* Blacklisted Assets */}
        {investment.blacklistedAssets.length > 0 && (
          <div className="p-4 rounded-lg border-2 border-red-300 bg-red-50/50 dark:bg-red-950/20">
            <h3 className="font-semibold text-red-900 dark:text-red-200 mb-3">
              ⚠️ Blacklisted Assets
            </h3>
            <div className="flex flex-wrap gap-2">
              {investment.blacklistedAssets.map((asset, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-full text-sm font-medium bg-red-200 text-red-900 dark:bg-red-800 dark:text-red-200"
                >
                  {asset}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
