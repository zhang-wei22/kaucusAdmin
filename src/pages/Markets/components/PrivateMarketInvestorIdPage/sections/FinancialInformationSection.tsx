import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FinancialInfo } from "../types";
import { TrendingUp, DollarSign, BarChart3 } from "lucide-react";

interface FinancialInformationSectionProps {
  financial: FinancialInfo;
}

export const FinancialInformationSection: React.FC<
  FinancialInformationSectionProps
> = ({ financial }) => {
  return (
    <Card className="border-l-4 border-l-emerald-500">
      <CardHeader className="pb-3">
        <CardTitle>Financial Information</CardTitle>
        <CardDescription>
          Capital deployment and financial performance
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Capital Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Total Capital Deployed
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              ₦{(financial.totalCapitalDeployed / 1000000).toFixed(1)}M
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Available Cash
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              ₦{(financial.availableCash / 1000000).toFixed(1)}M
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Funds On Hold
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              ₦{(financial.fundsOnHold / 1000000).toFixed(1)}M
            </p>
          </div>
        </div>

        {/* Investment Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Largest Investment
            </p>
            <p className="text-2xl font-bold text-foreground">
              ₦{(financial.largestInvestment / 1000000).toFixed(1)}M
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Average Investment Size
            </p>
            <p className="text-2xl font-bold text-foreground">
              ₦{(financial.averageInvestmentSize / 1000000).toFixed(1)}M
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Portfolio Volatility
            </p>
            <p className="text-2xl font-bold text-foreground">
              {financial.portfolioVolatility}%
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Dividend/Interest Income
            </p>
            <p className="text-2xl font-bold text-foreground">
              ₦{(financial.dividendIncome / 1000000).toFixed(2)}M
            </p>
          </div>
        </div>

        {/* Gains & Losses */}
        <div className="p-4 rounded-lg bg-emerald-50/50 border border-emerald-200/30 dark:bg-emerald-950/20">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            Realized Returns
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 rounded-lg bg-white/50 dark:bg-black/20">
              <p className="text-sm text-muted-foreground mb-1">
                Realized Gains
              </p>
              <p className="text-xl font-bold text-green-500">
                +₦{(financial.realizedGains / 1000000).toFixed(2)}M
              </p>
            </div>
            <div className="p-3 rounded-lg bg-white/50 dark:bg-black/20">
              <p className="text-sm text-muted-foreground mb-1">
                Realized Losses
              </p>
              <p className="text-xl font-bold text-red-500">
                -₦{(financial.realizedLosses / 1000000).toFixed(2)}M
              </p>
            </div>
            <div className="p-3 rounded-lg bg-white/50 dark:bg-black/20">
              <p className="text-sm text-muted-foreground mb-1">Net Result</p>
              <p
                className={`text-xl font-bold ${
                  financial.realizedGains - financial.realizedLosses >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {financial.realizedGains - financial.realizedLosses >= 0
                  ? "+"
                  : ""}
                ₦
                {(
                  (financial.realizedGains - financial.realizedLosses) /
                  1000000
                ).toFixed(2)}
                M
              </p>
            </div>
          </div>
        </div>

        {/* Monthly Investment Trend */}
        <div className="p-4 rounded-lg bg-slate-50/50 border border-slate-200/30 dark:bg-slate-950/20">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Monthly Investment Trend
          </h3>
          <div className="space-y-3">
            {financial.monthlyInvestmentTrend.map((trend, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-foreground">
                    {trend.month}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    ₦{(trend.amount / 1000000).toFixed(1)}M
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full"
                    style={{
                      width: `${
                        (trend.amount /
                          Math.max(
                            ...financial.monthlyInvestmentTrend.map(
                              (t) => t.amount,
                            ),
                          )) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
