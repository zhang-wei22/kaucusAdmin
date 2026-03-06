import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ReportingAnalytics } from "../types";
import { BarChart3, FileText, TrendingUp, Download } from "lucide-react";

interface ReportingAnalyticsSectionProps {
  reporting: ReportingAnalytics;
}

export const ReportingAnalyticsSection: React.FC<
  ReportingAnalyticsSectionProps
> = ({ reporting }) => {
  return (
    <Card className="border-l-4 border-l-lime-500">
      <CardHeader className="pb-3">
        <CardTitle>Reporting & Analytics</CardTitle>
        <CardDescription>
          Reports, benchmarks, and performance metrics
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Report Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Preferred Format
            </p>
            <p className="text-lg font-semibold text-foreground">
              {reporting.preferredReportFormat}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Report Frequency
            </p>
            <p className="text-lg font-semibold text-foreground">
              {reporting.reportFrequency}
            </p>
          </div>
        </div>

        {/* Performance Benchmarks */}
        <div className="p-4 rounded-lg bg-lime-50/50 border border-lime-200/30 dark:bg-lime-950/20">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-lime-600 dark:text-lime-400" />
            Performance Benchmarks
          </h3>
          <div className="space-y-2">
            {reporting.performanceBenchmarks.map((benchmark, idx) => (
              <div
                key={idx}
                className="px-3 py-2 rounded-lg bg-white/50 dark:bg-black/20 text-sm font-medium text-foreground"
              >
                {benchmark}
              </div>
            ))}
          </div>
        </div>

        {/* Risk Metrics */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Risk Metrics
          </h3>
          <div className="space-y-2">
            {reporting.riskMetrics.map((metric, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-border">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-foreground">
                    {metric.name}
                  </span>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">
                      {metric.value.toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Benchmark: {metric.benchmark.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tax Reporting */}
        <div className="p-4 rounded-lg bg-yellow-50/50 border border-yellow-200/30 dark:bg-yellow-950/20">
          <h3 className="font-semibold text-foreground mb-3">Tax Reporting</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-muted-foreground">Total Gains</p>
              <p className="text-lg font-bold text-green-600">
                ₦{(reporting.taxReporting.totalGains / 1000000).toFixed(2)}M
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Losses</p>
              <p className="text-lg font-bold text-red-600">
                ₦{(reporting.taxReporting.totalLosses / 1000000).toFixed(2)}M
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Net Capital Gain</p>
              <p className="text-lg font-bold text-foreground">
                ₦{(reporting.taxReporting.netCapitalGain / 1000000).toFixed(2)}M
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Filing Status</p>
              <p className="text-lg font-bold text-foreground">
                {reporting.taxReporting.filingStatus}
              </p>
            </div>
          </div>
        </div>

        {/* Account Statements */}
        {reporting.accountStatements.length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Account Statements
            </h3>
            <div className="space-y-2">
              {reporting.accountStatements.map((stmt) => (
                <div
                  key={stmt.id}
                  className="p-3 rounded-lg border border-border flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium text-foreground">{stmt.period}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(stmt.date).toLocaleDateString()}
                    </p>
                  </div>
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
