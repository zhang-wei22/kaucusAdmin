import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Portfolio, AssetAllocation } from "../types";
import { PORTFOLIO } from "@/features/investorId/investmentProfile/lib/InvestmentProfileApi";
import {
  TrendingUp,
  TrendingDown,
  PieChart,
  BarChart3,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Shimmer } from "@/components/ui/shimmer";

interface PortfolioHoldingsSectionProps {
  userId?: number;
}

const DEFAULT_ASSET_ALLOCATION: AssetAllocation[] = [
  { assetClass: "Equities", percentage: 34, value: 34000000 },
  { assetClass: "Fixed Income", percentage: 24, value: 24000000 },
  { assetClass: "Derivatives", percentage: 18, value: 18000000 },
  { assetClass: "Cash", percentage: 24, value: 24000000 },
];

const createEmptyPortfolio = (): Portfolio => ({
  totalValue: 0,
  currency: "NGN",
  numberOfInvestments: 0,
  holdings: [],
  assetAllocation: DEFAULT_ASSET_ALLOCATION,
  diversificationRatio: null,
  performanceYTD: null,
});

const buildPortfolioFromApi = (data: any): Portfolio => {
  const securities = Array.isArray(data?.securities) ? data.securities : [];
  const mappedHoldings = securities.map((sec: any, idx: number) => ({
    id: `holding-${idx}-${sec.security_id || "0"}-${sec.symbol || "unknown"}`,
    name: sec.security_name || "-",
    type: sec.symbol || "-",
    quantity: 0,
    purchaseDate: new Date().toISOString(),
    costBasis: 0,
    currentValue: Number(sec.ieo_price || 0),
    unrealizedPnL: 0,
    percentageOfPortfolio: 0,
  }));

  return {
    totalValue: Number(data?.stats?.totalValue ?? 0),
    currency: "NGN",
    numberOfInvestments: Number(data?.total ?? 0),
    holdings: mappedHoldings,
    assetAllocation: DEFAULT_ASSET_ALLOCATION,
    diversificationRatio: null,
    performanceYTD: null,
  };
};

const PortfolioHoldingsLoading: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-lg bg-muted/50 border border-border"
          >
            <div className="space-y-2">
              <Shimmer className="h-4 w-32" />
              <Shimmer className="h-6 w-20" />
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-indigo-50/50 border border-indigo-200/30 dark:bg-indigo-950/20">
        <div className="space-y-2">
          <Shimmer className="h-4 w-40" />
          {Array.from({ length: 3 }).map((_, idx) => (
            <Shimmer key={idx} className="h-3 w-full" />
          ))}
        </div>
      </div>
      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="p-3 border border-border rounded-lg bg-muted/40"
          >
            <div className="flex justify-between">
              <Shimmer className="h-4 w-32" />
              <Shimmer className="h-4 w-20" />
            </div>
            <div className="mt-2 space-y-2">
              <Shimmer className="h-3 w-24" />
              <Shimmer className="h-3 w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PortfolioHoldingsSection: React.FC<
  PortfolioHoldingsSectionProps
> = ({ userId }) => {
  const [portfolio, setPortfolio] = useState<Portfolio>(createEmptyPortfolio());
  const [expandedHolding, setExpandedHolding] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  const toggleHolding = (id: string) => {
    setExpandedHolding((prev) => (prev === id ? null : id));
  };

  const fetchPortfolio = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const response = await PORTFOLIO(userId, 1, 10);
      if (!response) {
        setError("No portfolio data found.");
        setPortfolio(createEmptyPortfolio());
        return;
      }
      setPortfolio(buildPortfolioFromApi(response));
    } catch (err) {
      console.error("Portfolio request failed", err);
      setError("Failed to load portfolio data.");
      setPortfolio(createEmptyPortfolio());
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    fetchedRef.current = false;
    setPortfolio(createEmptyPortfolio());
    setError(null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !fetchedRef.current) {
          fetchedRef.current = true;
          fetchPortfolio();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(sectionElement);

    const rect = sectionElement.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0 && !fetchedRef.current) {
      fetchedRef.current = true;
      fetchPortfolio();
    }

    return () => {
      observer.disconnect();
    };
  }, [userId, fetchPortfolio]);

  const displayPerformance =
    portfolio.performanceYTD === null ? "-" : `${portfolio.performanceYTD}%`;
  const displayDiversification =
    portfolio.diversificationRatio === null
      ? "-"
      : `${(portfolio.diversificationRatio * 100).toFixed(0)}%`;
  const performancePositive = (portfolio.performanceYTD ?? 0) >= 0;

  return (
    <Card ref={sectionRef} className="border-l-4 border-l-indigo-500">
      <CardHeader className="pb-3">
        <CardTitle>Portfolio & Holdings</CardTitle>
        <CardDescription>
          Current investments and asset allocation
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {loading ? (
          <PortfolioHoldingsLoading />
        ) : error ? (
          <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700">
            {error}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Total Portfolio Value
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {/* ₦{(portfolio.totalValue / 1000000).toFixed(1)}M */}
                  ₦{portfolio.totalValue}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {portfolio.currency}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Active Investments
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {portfolio.numberOfInvestments}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Performance (YTD)
                </p>
                <div className="flex items-center gap-2">
                  {portfolio.performanceYTD === null ? (
                    <span className="text-muted-foreground"></span>
                  ) : performancePositive ? (
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-500" />
                  )}
                  <p
                    className={`text-2xl font-bold ${
                      portfolio.performanceYTD === null
                        ? "text-muted-foreground"
                        : performancePositive
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {displayPerformance}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-muted/50 border border-border">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Diversification
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {displayDiversification}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {portfolio.diversificationRatio === null
                    ? ""
                    : "Well diversified"}
                </p>
              </div>
            </div>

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

            <div className="border-t border-border pt-6">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Individual Holdings ({portfolio.holdings.length})
              </h3>
              <div className="space-y-2">
                {portfolio.holdings.length === 0 ? (
                  <div className="p-3 rounded-lg border border-dashed border-border text-sm text-muted-foreground">
                    No holdings available
                  </div>
                ) : (
                  portfolio.holdings.map((holding) => (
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
                              {holding.type || "-"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 flex-shrink-0">
                          <div className="text-right">
                            <p className="font-semibold text-foreground">
                              {/* ₦{(holding.currentValue / 1000000).toFixed(2)}M */}
                              ₦{holding.currentValue}
                            </p>
                            <p
                              className={`text-xs font-medium ${
                                holding.unrealizedPnL >= 0
                                  ? "text-green-500"
                                  : "text-red-500"
                              }`}
                            >
                              {holding.unrealizedPnL >= 0 ? "+" : ""}
                              {/* {(holding.unrealizedPnL / 1000000).toFixed(2)}M */}
                              {holding.unrealizedPnL}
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
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
