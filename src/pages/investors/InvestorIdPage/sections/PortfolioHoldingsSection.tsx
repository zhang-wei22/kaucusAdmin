import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Portfolio } from "../types";
import {
  TrendingUp,
  TrendingDown,
  PieChart,
  BarChart3,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface PortfolioHoldingsSectionProps {
  portfolio: Portfolio;
}

export const PortfolioHoldingsSection: React.FC<
  PortfolioHoldingsSectionProps
> = ({ portfolio }) => {
  const [expandedHolding, setExpandedHolding] = useState<string | null>(null);

  const toggleHolding = (id: string) => {
    setExpandedHolding(expandedHolding === id ? null : id);
  };

  return (
    <Card className="border-l-4 border-l-indigo-500">
      <CardHeader className="pb-3">
        <CardTitle>Portfolio & Holdings</CardTitle>
        <CardDescription>
          Current investments and asset allocation
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Total Value */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Total Portfolio Value
            </p>
            <p className="text-2xl font-bold text-foreground">
              ₦{(portfolio.totalValue / 1000000).toFixed(1)}M
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {portfolio.currency}
            </p>
          </div>

          {/* Number of Investments */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Active Investments
            </p>
            <p className="text-2xl font-bold text-foreground">
              {portfolio.numberOfInvestments}
            </p>
          </div>

          {/* YTD Performance */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Performance (YTD)
            </p>
            <div className="flex items-center gap-2">
              {portfolio.performanceYTD >= 0 ? (
                <TrendingUp className="w-5 h-5 text-green-500" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-500" />
              )}
              <p
                className={`text-2xl font-bold ${
                  portfolio.performanceYTD >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {portfolio.performanceYTD}%
              </p>
            </div>
          </div>

          {/* Diversification */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Diversification
            </p>
            <p className="text-2xl font-bold text-foreground">
              {(portfolio.diversificationRatio * 100).toFixed(0)}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Well diversified
            </p>
          </div>
        </div>

        {/* Asset Allocation */}
        <div className="p-4 rounded-lg bg-indigo-50/50 border border-indigo-200/30 dark:bg-indigo-950/20">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Asset Allocation
          </h3>
          <div className="space-y-3">
            {portfolio.assetAllocation.map((asset) => (
              <div key={asset.assetClass}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-foreground">
                    {asset.assetClass}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    ₦{(asset.value / 1000000).toFixed(1)}M ({asset.percentage}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${asset.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Holdings List */}
        <div className="border-t border-border pt-6">
          <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Individual Holdings ({portfolio.holdings.length})
          </h3>
          <div className="space-y-2">
            {portfolio.holdings.map((holding) => (
              <div
                key={holding.id}
                className="border border-border rounded-lg overflow-hidden hover:bg-muted/30 transition-colors"
              >
                <button
                  onClick={() => toggleHolding(holding.id)}
                  className="w-full p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 flex-1 text-left">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">
                        {holding.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {holding.type} • {holding.quantity.toLocaleString()}{" "}
                        units
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        ₦{(holding.currentValue / 1000000).toFixed(2)}M
                      </p>
                      <p
                        className={`text-xs font-medium ${
                          holding.unrealizedPnL >= 0
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      >
                        {holding.unrealizedPnL >= 0 ? "+" : ""}
                        {(holding.unrealizedPnL / 1000000).toFixed(2)}M (
                        {(
                          ((holding.currentValue - holding.costBasis) /
                            holding.costBasis) *
                          100
                        ).toFixed(1)}
                        %)
                      </p>
                    </div>
                    {expandedHolding === holding.id ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {expandedHolding === holding.id && (
                  <div className="px-4 py-3 bg-muted/30 border-t border-border space-y-3 text-sm">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-muted-foreground">Purchase Date</p>
                        <p className="font-medium text-foreground">
                          {new Date(holding.purchaseDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Cost Basis</p>
                        <p className="font-medium text-foreground">
                          ₦{(holding.costBasis / 1000000).toFixed(2)}M
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Current Value</p>
                        <p className="font-medium text-foreground">
                          ₦{(holding.currentValue / 1000000).toFixed(2)}M
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Portfolio %</p>
                        <p className="font-medium text-foreground">
                          {holding.percentageOfPortfolio}%
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Unrealized P&L</p>
                        <p
                          className={`font-medium ${
                            holding.unrealizedPnL >= 0
                              ? "text-green-500"
                              : "text-red-500"
                          }`}
                        >
                          ₦{(holding.unrealizedPnL / 1000000).toFixed(2)}M
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
