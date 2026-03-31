/**
 * Portfolio Section Component
 * Displays fiat balances and asset holdings
 * Responsibility: Portfolio visualization and details
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { TrendingUp, Wallet, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ApiClient from "@/exchange/client";
import type { Portfolio, FiatBalance } from "@/features/dealers/types/dealer-detail.types";

interface PortfolioSectionProps {
  portfolio: Portfolio;
}

interface PortfolioOverviewApiResponse {
  fiat_balances_by_currency: Array<{
    available: string;
    currency: string;
    interest: string;
    locked: string;
    total: string;
  }>;
  overview: {
    asset_value: string;
    fiat_balance: string;
    total_portfolio_value: string;
  };
}

const createBalanceFromApi = (balance: PortfolioOverviewApiResponse["fiat_balances_by_currency"][number]): FiatBalance => ({
  currency: balance.currency,
  balance: Number(balance.total) || 0,
  available: Number(balance.available) || 0,
  locked: Number(balance.locked) || 0,
  interestEarned: balance.interest ? Number(balance.interest) : 0,
});

const OverviewSkeleton: React.FC = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="h-32 rounded-lg bg-gray-100 animate-pulse"
        />
      ))}
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="h-40 rounded-lg bg-gray-100 animate-pulse"
        />
      ))}
    </div>
  </div>
);

interface PortfolioAssetApiItem {
  price: string;
  quantity: string;
  security: string;
  security_name: string;
  security_symbol: string;
  type: string;
  unrealized_pnl: string;
  value: string;
}

interface PortfolioAssetsApiResponse {
  data: PortfolioAssetApiItem[];
  meta: {
    limit: number;
    page: number;
    total: number;
    total_pages: number;
  };
}

const mapAssetFromApi = (item: PortfolioAssetApiItem) => ({
  assetId: item.security_symbol || item.security,
  assetName: item.security_name || item.security,
  assetType: item.type || "-",
  quantity: Number(item.quantity) || 0,
  currentPrice: Number(item.price) || 0,
  currentValue: Number(item.value) || 0,
  costBasis: 0,
  unrealizedPnl: item.unrealized_pnl ? Number(item.unrealized_pnl) : 0,
  realizedPnlYtd: 0,
  realizedPnlAllTime: 0,
});

const AssetsSkeleton: React.FC = () => (
  <div className="space-y-4">
    {Array.from({ length: 5 }).map((_, idx) => (
      <div key={idx} className="h-12 rounded-lg bg-gray-100 animate-pulse" />
    ))}
  </div>
);

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  portfolio,
}) => {
  const { id } = useParams<{ id?: string }>();
  const [activeTab, setActiveTab] = useState("overview");
  const [overviewData, setOverviewData] = useState<PortfolioOverviewApiResponse | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [overviewError, setOverviewError] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<HTMLDivElement | null>(null);

  const [assetItems, setAssetItems] = useState<ReturnType<typeof mapAssetFromApi>[]>([]);
  const [assetsPage, setAssetsPage] = useState(1);
  const [assetsTotalPages, setAssetsTotalPages] = useState<number | null>(null);
  const [assetsLoading, setAssetsLoading] = useState(false);
  const [assetsLoadingMore, setAssetsLoadingMore] = useState(false);
  const [assetsError, setAssetsError] = useState<string | null>(null);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const assetsContainerRef = useRef<HTMLDivElement | null>(null);
  const assetsBottomRef = useRef<HTMLDivElement | null>(null);

  const hasMoreAssets =
    assetsTotalPages === null || assetsPage < assetsTotalPages;

  const displayPortfolio = useMemo(() => {
    if (!overviewData) {
      return portfolio;
    }

    const parsedAssetValue = Number(overviewData.overview.asset_value);
    const assetValue = Number.isFinite(parsedAssetValue)
      ? parsedAssetValue
      : portfolio.assets.reduce((sum, asset) => sum + asset.currentValue, 0);

    const parsedTotalValue = Number(overviewData.overview.total_portfolio_value);
    const totalValue = Number.isFinite(parsedTotalValue)
      ? parsedTotalValue
      : portfolio.totalValue;

    const parsedFiatBalance = Number(overviewData.overview.fiat_balance);
    const fiatBalance = Number.isFinite(parsedFiatBalance)
      ? parsedFiatBalance
      : portfolio.fiatBalances.reduce((sum, balance) => sum + balance.balance, 0);

    return {
      ...portfolio,
      totalValue,
      fiatBalances: overviewData.fiat_balances_by_currency.map(createBalanceFromApi),
      assetValue,
      fiatBalance,
    };
  }, [overviewData, portfolio]);

  const fetchPortfolioOverview = useCallback(async () => {
    if (!id || overviewLoading || overviewData || activeTab !== "overview" || !isVisible) {
      return;
    }

    setOverviewLoading(true);
    setOverviewError(null);

    try {
      const response = await new ApiClient("broker").get(
        `/admin/company/dealers/${id}/portfolio/overview`,
      );

      const data = response?.data?.data ?? response?.data;

      if (!data || !data.overview) {
        throw new Error("Portfolio overview not found");
      }

      setOverviewData(data as PortfolioOverviewApiResponse);
    } catch (error) {
      console.error("Failed to load portfolio overview", error);
      setOverviewError("Failed to load portfolio overview");
    } finally {
      setOverviewLoading(false);
    }
  }, [id, overviewData, overviewLoading, activeTab, isVisible]);

  useEffect(() => {
    setOverviewData(null);
    setOverviewError(null);
    setOverviewLoading(false);
  }, [id]);

  useEffect(() => {
    const element = observerRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: "0px 0px -25% 0px",
        threshold: 0.2,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (
      isVisible &&
      activeTab === "overview" &&
      !overviewData &&
      !overviewLoading &&
      !overviewError
    ) {
      fetchPortfolioOverview();
    }
  }, [activeTab, fetchPortfolioOverview, isVisible, overviewData, overviewLoading, overviewError]);

  const fetchPortfolioAssets = useCallback(
    async (page = 1) => {
      if (!id || activeTab !== "assets") {
        return;
      }

      if (page > 1 && !hasMoreAssets) {
        return;
      }

      const initialLoad = page === 1;
      if (initialLoad) {
        setAssetsLoading(true);
        setAssetsError(null);
      } else {
        setAssetsLoadingMore(true);
      }

      try {
        const response = await new ApiClient("broker").get(
          `/admin/company/dealers/${id}/portfolio/assets`,
          { page, limit: 15 },
        );

        const payload = response?.data;
        const pageData = payload?.data && Array.isArray(payload.data) ? payload : payload;

        if (!pageData || !Array.isArray(pageData.data)) {
          throw new Error("Portfolio assets response malformed");
        }

        const mappedAssets = pageData.data.map(mapAssetFromApi);
        setAssetItems((prev) => (page === 1 ? mappedAssets : [...prev, ...mappedAssets]));
        setAssetsPage(pageData.meta?.page ?? page);
        setAssetsTotalPages(pageData.meta?.total_pages ?? 1);
        setAssetsLoaded(true);
      } catch (error) {
        console.error("Failed to load portfolio assets", error);
        setAssetsError("Failed to load portfolio assets");
      } finally {
        if (initialLoad) {
          setAssetsLoading(false);
        } else {
          setAssetsLoadingMore(false);
        }
      }
    },
    [id, activeTab, hasMoreAssets],
  );

  useEffect(() => {
    if (activeTab === "assets" && !assetsLoaded && !assetsLoading && !assetsError) {
      fetchPortfolioAssets(1);
    }
  }, [activeTab, assetsLoaded, assetsLoading, assetsError, fetchPortfolioAssets]);

  useEffect(() => {
    if (
      activeTab !== "assets" ||
      !assetsContainerRef.current ||
      !assetsBottomRef.current ||
      assetsLoadingMore ||
      assetsLoading ||
      !hasMoreAssets
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !assetsLoadingMore && !assetsLoading) {
          fetchPortfolioAssets(assetsPage + 1);
        }
      },
      {
        root: assetsContainerRef.current,
        rootMargin: "0px 0px 200px 0px",
        threshold: 0.1,
      },
    );

    observer.observe(assetsBottomRef.current);
    return () => {
      observer.disconnect();
    };
  }, [activeTab, assetsPage, assetsLoadingMore, assetsLoading, hasMoreAssets, fetchPortfolioAssets]);

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatPercentage = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "percent",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value / 100);
  };

  const getTotalFiatBalance = (): number => {
    if (typeof displayPortfolio.fiatBalance === "number") {
      return displayPortfolio.fiatBalance;
    }

    return displayPortfolio.fiatBalances.reduce(
      (sum, balance) => sum + balance.balance,
      0,
    );
  };

  const getTotalAssetValue = (): number => {
    return displayPortfolio.assets.reduce((sum, asset) => sum + asset.currentValue, 0);
  };

  const getTotalUnrealizedPnl = (): number => {
    return displayPortfolio.assets.reduce(
      (sum, asset) => sum + asset.unrealizedPnl,
      0,
    );
  };

  const assetList = assetsLoaded ? assetItems : portfolio.assets;

  return (
    <div ref={observerRef}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5" />
            Portfolio
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="assets">Assets</TabsTrigger>
              <TabsTrigger value="collateral">Collateral</TabsTrigger>
            </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            {overviewLoading || (!overviewData && !overviewError) ? (
              <OverviewSkeleton />
            ) : overviewError ? (
              <div className="text-center text-red-600">
                {overviewError}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Total Portfolio Value */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">
                      Total Portfolio Value
                    </p>
                    <p className="text-2xl font-bold text-blue-900">
                      {formatCurrency(displayPortfolio.totalValue)}
                    </p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
              </div>

              {/* Fiat Balance */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 mb-1">Fiat Balance</p>
                <p className="text-2xl font-bold text-green-900">
                  {formatCurrency(getTotalFiatBalance())}
                </p>

              </div>

              {/* Asset Value */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                <p className="text-sm text-gray-600 mb-1">Asset Value</p>
                <p className="text-2xl font-bold text-purple-900">
                  {formatCurrency(displayPortfolio.assetValue ?? getTotalAssetValue())}
                </p>
             
              </div>
            </div>

            {/* Fiat Balances Details */}
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-700">
                Fiat Balances by Currency
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {displayPortfolio.fiatBalances.map((balance, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 p-4 rounded border border-gray-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-gray-700">
                        {balance.currency}
                      </h5>
                      <Zap className="w-4 h-4 text-amber-600" />
                    </div>
                    <div className="space-y-1 text-sm">
                      <p className="flex justify-between">
                        <span className="text-gray-600">Total:</span>
                        <span className="font-medium">
                          {formatCurrency(balance.balance)}
                        </span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-gray-600">Available:</span>
                        <span className="font-medium text-green-600">
                          {formatCurrency(balance.available)}
                        </span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-gray-600">Locked:</span>
                        <span className="font-medium text-orange-600">
                          {formatCurrency(balance.locked)}
                        </span>
                      </p>
                      {balance.interestEarned > 0 && (
                        <p className="flex justify-between">
                          <span className="text-gray-600">Interest:</span>
                          <span className="font-medium text-green-600">
                            +{formatCurrency(balance.interestEarned)}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
              </>
            )}
          </TabsContent>

          {/* Assets Tab */}
          <TabsContent value="assets" className="space-y-4">
            {assetsLoading && assetItems.length === 0 ? (
              <AssetsSkeleton />
            ) : assetsError ? (
              <div className="text-center text-red-600">
                {assetsError}
              </div>
            ) : (
              <>
                <div
                  ref={assetsContainerRef}
                  className="overflow-y-auto max-h-[420px] border border-gray-200 rounded-lg"
                >
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="text-left py-2 px-4 font-semibold">Asset</th>
                        <th className="text-right py-2 px-4 font-semibold">Type</th>
                        <th className="text-right py-2 px-4 font-semibold">
                          Quantity
                        </th>
                        <th className="text-right py-2 px-4 font-semibold">
                          Price
                        </th>
                        <th className="text-right py-2 px-4 font-semibold">
                          Value
                        </th>
                        <th className="text-right py-2 px-4 font-semibold">
                          Unrealized P&L
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {assetList.map((asset, idx) => (
                        <tr
                          key={`${asset.assetId}-${idx}`}
                          className="border-b border-gray-200 hover:bg-gray-50"
                        >
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-semibold text-gray-900">
                                {asset.assetId}
                              </p>
                              <p className="text-xs text-gray-500">
                                {asset.assetName}
                              </p>
                            </div>
                          </td>
                          <td className="text-right py-3 px-4 text-gray-600">
                            {asset.assetType}
                          </td>
                          <td className="text-right py-3 px-4 font-medium">
                            {asset.quantity.toLocaleString()}
                          </td>
                          <td className="text-right py-3 px-4 font-medium">
                            {formatCurrency(asset.currentPrice)}
                          </td>
                          <td className="text-right py-3 px-4 font-semibold">
                            {formatCurrency(asset.currentValue)}
                          </td>
                          <td
                            className={`text-right py-3 px-4 font-semibold ${asset.unrealizedPnl >= 0 ? "text-green-600" : "text-red-600"}`}
                          >
                            {asset.unrealizedPnl >= 0 ? "+" : ""}
                            {formatCurrency(asset.unrealizedPnl)}
                          </td>
                        </tr>
                      ))}
                      {!assetsLoading && assetItems.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-6 text-center text-gray-500">
                            No assets available.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  <div ref={assetsBottomRef} className="h-1" />
                </div>

                {assetsLoadingMore && (
                  <div className="text-center py-3 text-gray-500">
                    Loading more assets...
                  </div>
                )}

                {!assetsLoadingMore && assetsLoaded && !hasMoreAssets && assetItems.length > 0 && (
                  <div className="text-center py-3 text-gray-500">
                    You’ve reached the end of the asset list
                  </div>
                )}

                {/* Asset Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-4">
                      YTD Performance
                    </h4>
                    <div className="space-y-2">
                      {assetList.map((asset, idx) => (
                        <div
                          key={`${asset.assetId}-ytd-${idx}`}
                          className="flex justify-between text-sm p-2 bg-gray-50 rounded"
                        >
                          <span className="font-medium">{asset.assetId}</span>
                          <span
                            className={
                              asset.realizedPnlYtd >= 0
                                ? "text-green-600"
                                : "text-red-600"
                            }
                          >
                            {asset.realizedPnlYtd >= 0 ? "+" : ""}
                            {formatCurrency(asset.realizedPnlYtd)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 mb-4">
                      All-Time Performance
                    </h4>
                    <div className="space-y-2">
                      {assetList.map((asset, idx) => (
                        <div
                          key={`${asset.assetId}-alltime-${idx}`}
                          className="flex justify-between text-sm p-2 bg-gray-50 rounded"
                        >
                          <span className="font-medium">{asset.assetId}</span>
                          <span
                            className={
                              asset.realizedPnlAllTime >= 0
                                ? "text-green-600"
                                : "text-red-600"
                            }
                          >
                            {asset.realizedPnlAllTime >= 0 ? "+" : ""}
                            {formatCurrency(asset.realizedPnlAllTime)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </TabsContent>

          {/* Collateral Tab */}
          <TabsContent value="collateral" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-600 mb-1">
                  Total Collateral Value
                </p>
                <p className="text-2xl font-bold text-orange-900">
                  {formatCurrency(
                    portfolio.collateral.reduce((sum, c) => sum + c.value, 0),
                  )}
                </p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-lg border border-indigo-200">
                <p className="text-sm text-gray-600 mb-1">
                  Available Collateral
                </p>
                <p className="text-2xl font-bold text-indigo-900">
                  {formatCurrency(
                    portfolio.collateral.reduce(
                      (sum, c) => sum + c.availableCollateral,
                      0,
                    ),
                  )}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left py-2 px-4 font-semibold">Asset</th>
                    <th className="text-right py-2 px-4 font-semibold">
                      Quantity
                    </th>
                    <th className="text-right py-2 px-4 font-semibold">
                      Value
                    </th>
                    <th className="text-right py-2 px-4 font-semibold">
                      Haircut
                    </th>
                    <th className="text-right py-2 px-4 font-semibold">
                      Available
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {portfolio.collateral.map((collateral, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {collateral.assetId}
                          </p>
                          <p className="text-xs text-gray-500">
                            {collateral.assetName}
                          </p>
                        </div>
                      </td>
                      <td className="text-right py-3 px-4 font-medium">
                        {collateral.quantity.toLocaleString()}
                      </td>
                      <td className="text-right py-3 px-4 font-semibold">
                        {formatCurrency(collateral.value)}
                      </td>
                      <td className="text-right py-3 px-4 font-medium">
                        {formatPercentage(collateral.haircutRate * 100)}
                      </td>
                      <td className="text-right py-3 px-4 font-semibold text-green-600">
                        {formatCurrency(collateral.availableCollateral)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
    </div>
  );
};
