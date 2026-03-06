import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RiskCompliance } from "../types";
import {
  AlertTriangle,
  BarChart3,
  Globe,
  Building2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface RiskComplianceSectionProps {
  riskCompliance: RiskCompliance;
}

export const RiskComplianceSection: React.FC<RiskComplianceSectionProps> = ({
  riskCompliance,
}) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "concentration",
  );

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const getRiskColor = (level: string) => {
    const colors: Record<string, string> = {
      low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      medium:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    };
    return colors[level] || colors.low;
  };

  return (
    <Card className="border-l-4 border-l-red-500">
      <CardHeader className="pb-3">
        <CardTitle>Risk & Compliance Dashboard</CardTitle>
        <CardDescription>
          Risk assessment and compliance monitoring
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Risk Score */}
        <div className="p-4 rounded-lg bg-red-50/50 border border-red-200/30 dark:bg-red-950/20">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
              Overall Risk Score
            </h3>
            <span className="text-3xl font-bold text-red-600 dark:text-red-400">
              {riskCompliance.riskScore}
            </span>
          </div>
          <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-500 rounded-full"
              style={{ width: `${riskCompliance.riskScore}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Score Range: 0-100 (Higher = More Risk)
          </p>
        </div>

        {/* Concentration Risk */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("concentration")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5" />
              <span className="font-semibold text-foreground">
                Concentration Risk
              </span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(
                riskCompliance.concentrationRisk.status,
              )}`}
            >
              {riskCompliance.concentrationRisk.status.toUpperCase()}
            </span>
            {expandedSection === "concentration" ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "concentration" && (
            <div className="p-4 space-y-3">
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">
                  Largest Position
                </p>
                <p className="text-lg font-bold text-foreground">
                  {riskCompliance.concentrationRisk.largestPosition}%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-2">
                  Recommendation
                </p>
                <p className="text-sm text-foreground">
                  {riskCompliance.concentrationRisk.recommendation}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Counterparty Risk */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("counterparty")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <Building2 className="w-5 h-5" />
              <span className="font-semibold text-foreground">
                Counterparty Risk
              </span>
            </div>
            {expandedSection === "counterparty" ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "counterparty" && (
            <div className="p-4 space-y-2">
              {riskCompliance.counterpartyRisk.exposures.map((exp, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-muted/30">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium text-foreground">
                      {exp.counterparty}
                    </p>
                    <span className="text-sm font-semibold text-foreground">
                      {exp.percentage}%
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    ₦{(exp.exposure / 1000000).toFixed(2)}M exposure
                  </p>
                  <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-orange-500 rounded-full"
                      style={{ width: `${exp.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Liquidity Risk */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("liquidity")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <span className="font-semibold text-foreground">
              Liquidity Risk
            </span>
            {expandedSection === "liquidity" ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "liquidity" && (
            <div className="p-4 space-y-3">
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">
                  Illiquid Assets
                </p>
                <p className="text-lg font-bold text-foreground">
                  ₦
                  {(
                    riskCompliance.liquidityRisk.illiquidAssets / 1000000
                  ).toFixed(1)}
                  M
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">
                  Liquidity Score
                </p>
                <p className="text-lg font-bold text-foreground">
                  {riskCompliance.liquidityRisk.liquidityScore}%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/30">
                <p className="text-sm text-muted-foreground mb-1">
                  Time to Exit
                </p>
                <p className="text-lg font-bold text-foreground">
                  {riskCompliance.liquidityRisk.timeToExit}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Currency Risk */}
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection("currency")}
            className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5" />
              <span className="font-semibold text-foreground">
                Currency Risk
              </span>
            </div>
            {expandedSection === "currency" ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
          {expandedSection === "currency" && (
            <div className="p-4 space-y-2">
              {riskCompliance.currencyRisk.exposures.map((exp, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-muted/30">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-medium text-foreground">
                      {exp.currency}
                    </p>
                    <span className="text-sm font-semibold text-foreground">
                      {exp.percentage}%
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    ₦{(exp.amount / 1000000).toFixed(2)}M
                  </p>
                  <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-cyan-500 rounded-full"
                      style={{ width: `${exp.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Compliance Violations */}
        {riskCompliance.complianceViolations.length > 0 && (
          <div className="p-4 rounded-lg bg-red-50/50 border-2 border-red-300 dark:bg-red-950/20">
            <h3 className="font-semibold text-red-900 dark:text-red-200 mb-3">
              ⚠️ Compliance Violations
            </h3>
            <div className="space-y-2">
              {riskCompliance.complianceViolations.map((v) => (
                <div
                  key={v.id}
                  className="p-2 rounded bg-red-100 dark:bg-red-900/30 text-sm"
                >
                  <p className="font-medium text-red-900 dark:text-red-200">
                    {v.type}
                  </p>
                  <p className="text-xs text-red-800 dark:text-red-300 mt-1">
                    {v.date} • {v.resolved ? "Resolved" : "Open"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
