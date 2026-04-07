/**
 * Offers Section Component
 * Displays offers overview, statistics, and offer list with filtering
 * Responsibility: Offers management and visualization
 */

import { ShoppingCart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import ApiClient from "@/exchange/client";
import type { OffersSection as OffersSectionType, Offer } from "@/features/dealers/types/dealer-detail.types";

interface OffersSectionComponentProps {
  offers: OffersSectionType;
}

interface OffersOverviewApiResponse {
  data: {
    active_offers: number;
    average_value: string;
    cancelled_offers: number;
    completed_trades: number;
    disputed_offers: number;
    inactive_offers: number;
    success_rate: string;
    total_offers: number;
    total_value: string;
  };
}

interface AllOffersApiItem {
  offer_id: string;
  asset_symbol: string;
  asset_name: string;
  quantity: string | number;
  price: string | number;
  market_price: string | number;
  difference_percent: string | number;
  status: string;
  expiration_date: string;
}

interface AllOffersApiResponse {
  data: AllOffersApiItem[];
  meta: {
    limit: number;
    page: number;
    total: number;
    total_pages: number;
  };
}

export const OffersSection: React.FC<OffersSectionComponentProps> = ({
  offers,
}) => {
  const { id } = useParams<{ id?: string }>();
  const [activeTab, setActiveTab] = useState("overview");
  const [overviewData, setOverviewData] = useState<OffersOverviewApiResponse | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [overviewError, setOverviewError] = useState<string | null>(null);

  type OfferTabKey = "all-offers" | "active" | "inactive";
  const tabKeyFromValue = (tabValue: string): OfferTabKey | null => {
    if (tabValue === "all") return "all-offers";
    if (tabValue === "active") return "active";
    if (tabValue === "inactive") return "inactive";
    return null;
  };

  const [offersByTab, setOffersByTab] = useState<Record<OfferTabKey, Offer[]>>({
    "all-offers": [],
    active: [],
    inactive: [],
  });
  const [pageByTab, setPageByTab] = useState<Record<OfferTabKey, number>>({
    "all-offers": 1,
    active: 1,
    inactive: 1,
  });
  const [totalByTab, setTotalByTab] = useState<Record<OfferTabKey, number | null>>({
    "all-offers": null,
    active: null,
    inactive: null,
  });
  const [hasMoreByTab, setHasMoreByTab] = useState<Record<OfferTabKey, boolean>>({
    "all-offers": true,
    active: true,
    inactive: true,
  });
  const [loadingByTab, setLoadingByTab] = useState<Record<OfferTabKey, boolean>>({
    "all-offers": false,
    active: false,
    inactive: false,
  });
  const [loadingMoreByTab, setLoadingMoreByTab] = useState<Record<OfferTabKey, boolean>>({
    "all-offers": false,
    active: false,
    inactive: false,
  });
  const [errorByTab, setErrorByTab] = useState<Record<OfferTabKey, string | null>>({
    "all-offers": null,
    active: null,
    inactive: null,
  });
  const [initializedByTab, setInitializedByTab] = useState<Record<OfferTabKey, boolean>>({
    "all-offers": false,
    active: false,
    inactive: false,
  });

  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<HTMLDivElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const fetchOverviewData = useCallback(async () => {
    if (!id || overviewLoading || overviewData) return;

    setOverviewLoading(true);
    setOverviewError(null);

    try {
      const response = await new ApiClient("broker").get(
        `/admin/company/dealers/${id}/offers/overview`
      );
      setOverviewData(response.data);
    } catch (error) {
      console.error("Failed to fetch offers overview:", error);
      setOverviewError("Failed to load overview data");
    } finally {
      setOverviewLoading(false);
    }
  }, [id, overviewLoading, overviewData]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible && activeTab === "overview") {
      fetchOverviewData();
    }
  }, [isVisible, activeTab, fetchOverviewData]);

  const displayOffers = {
    ...offers,
    ...(overviewData && {
      total: overviewData.data.total_offers,
      active: overviewData.data.active_offers,
      pending: overviewData.data.inactive_offers,
      completed: overviewData.data.completed_trades,
      disputed: overviewData.data.disputed_offers,
      cancelled: overviewData.data.cancelled_offers,
      successRate: parseFloat(overviewData.data.success_rate),
      averageValue: parseFloat(overviewData.data.average_value),
      totalValue: parseFloat(overviewData.data.total_value),
    }),
  };

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  };

  const getOfferStatusColor = (
    status: string,
  ): "success" | "warning" | "destructive" | "muted" => {
    switch (status) {
      case "active":
      case "accepted":
        return "success";
      case "pending":
      case "reviewed":
        return "warning";
      case "completed":
        return "muted";
      case "disputed":
        return "destructive";
      case "cancelled":
        return "muted";
      default:
        return "muted";
    }
  };

  const convertApiOfferToInternal = (apiItem: AllOffersApiItem): Offer => ({
    offerId: apiItem.offer_id,
    assetId: apiItem.asset_symbol,
    assetName: apiItem.asset_name,
    assetType: apiItem.asset_symbol,
    quantity: Number(apiItem.quantity),
    offeredPrice: Number(apiItem.price),
    currentMarketPrice: Number(apiItem.market_price),
    priceDifference: Number(apiItem.difference_percent),
    expirationDate: apiItem.expiration_date,
    datePosted: "",
    counterparty: "",
    status: apiItem.status as any,
    createdDate: apiItem.expiration_date,
  });

  const fetchOffersByTab = useCallback(
    async (tabKey: OfferTabKey, page = 1): Promise<void> => {
      if (!id) return;

      const isFirstFetch = page === 1;

      if (isFirstFetch && loadingByTab[tabKey]) return;
      if (!isFirstFetch && loadingMoreByTab[tabKey]) return;
      if (!isFirstFetch && !hasMoreByTab[tabKey]) return;

      const limit = 15;
      const queryStatus = tabKey;

      if (isFirstFetch) {
        setLoadingByTab((prev) => ({ ...prev, [tabKey]: true }));
        setErrorByTab((prev) => ({ ...prev, [tabKey]: null }));
      } else {
        setLoadingMoreByTab((prev) => ({ ...prev, [tabKey]: true }));
      }

      try {
        const response = await new ApiClient("broker").get(
          `/admin/company/dealers/${id}/offers?status=${queryStatus}&page=${page}&limit=${limit}`
        );

        if (response.data.data === null) {
          setErrorByTab((prev) => ({ ...prev, [tabKey]: "There are currently no offers" }));
          setInitializedByTab((prev) => ({ ...prev, [tabKey]: true }));
        } else {
          const receivedData = response.data.data.map(convertApiOfferToInternal);
          setOffersByTab((prev) => ({
            ...prev,
            [tabKey]: isFirstFetch ? receivedData : [...prev[tabKey], ...receivedData],
          }));

          setPageByTab((prev) => ({ ...prev, [tabKey]: page }));
          setTotalByTab((prev) => ({ ...prev, [tabKey]: response.data.meta.total }));

          const totalPages = response.data.meta.total_pages;
          setHasMoreByTab((prev) => ({ ...prev, [tabKey]: page < totalPages }));
          setInitializedByTab((prev) => ({ ...prev, [tabKey]: true }));
        }
      } catch (error) {
        console.error("Failed to fetch offers for tab", tabKey, error);
        setErrorByTab((prev) => ({ ...prev, [tabKey]: "Unable to fetch offers at this moment"}));
      } finally {
        if (isFirstFetch) {
          setLoadingByTab((prev) => ({ ...prev, [tabKey]: false }));
        } else {
          setLoadingMoreByTab((prev) => ({ ...prev, [tabKey]: false }));
        }
      }
    },
    [id, hasMoreByTab, loadingByTab, loadingMoreByTab]
  );

  useEffect(() => {
    if (!id) return;
    setOffersByTab({ "all-offers": [], active: [], inactive: [] });
    setPageByTab({ "all-offers": 1, active: 1, inactive: 1 });
    setTotalByTab({ "all-offers": null, active: null, inactive: null });
    setHasMoreByTab({ "all-offers": true, active: true, inactive: true });
    setErrorByTab({ "all-offers": null, active: null, inactive: null });
    setInitializedByTab({ "all-offers": false, active: false, inactive: false });
  }, [id]);

  useEffect(() => {
    const tabKey = tabKeyFromValue(activeTab);
    if (!tabKey) return;

    if (!initializedByTab[tabKey] && !errorByTab[tabKey]) {
      fetchOffersByTab(tabKey, 1);
    }
  }, [activeTab, initializedByTab, fetchOffersByTab, errorByTab]);

  useEffect(() => {
    const tabKey = tabKeyFromValue(activeTab);
    if (!tabKey || activeTab === "overview" || activeTab === "statistics") return;
    if (!loadMoreRef.current || loadingByTab[tabKey] || loadingMoreByTab[tabKey] || !hasMoreByTab[tabKey]) {
      return;
    }

    const loadMoreObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMoreByTab[tabKey] && !loadingByTab[tabKey] && !loadingMoreByTab[tabKey]) {
          fetchOffersByTab(tabKey, pageByTab[tabKey] + 1);
        }
      },
      { rootMargin: "200px", threshold: 0.1 }
    );

    loadMoreObserver.observe(loadMoreRef.current);

    return () => {
      if (loadMoreRef.current) {
        loadMoreObserver.unobserve(loadMoreRef.current);
      }
    };
  }, [activeTab, pageByTab, hasMoreByTab, loadingByTab, loadingMoreByTab, fetchOffersByTab]);

  const filteredOffers =
    activeTab === "all" || activeTab === "active" || activeTab === "inactive"
      ? offersByTab[tabKeyFromValue(activeTab)!]
      : offers.offers;

  return (
    <Card ref={observerRef}>
      <CardHeader className="sticky top-0 bg-white z-10 border-b">
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          Offers Management
        </CardTitle>
      </CardHeader>
      <CardContent className="max-h-[60vh] overflow-y-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-4 sticky top-0 bg-white z-10">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="all">
              All Offers
            </TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="inactive">
              Inactive
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            {overviewLoading ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-20 bg-gray-100 animate-pulse rounded-lg"
                    />
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Array.from({ length: 3 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-24 bg-gray-100 animate-pulse rounded-lg"
                    />
                  ))}
                </div>
              </div>
            ) : overviewError ? (
              <div className="text-center py-8 text-gray-500">
                {overviewError}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-xs text-gray-600 mb-1">Total Offers</p>
                    <p className="text-2xl font-bold text-blue-900">
                      {displayOffers.total}
                    </p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-xs text-gray-600 mb-1">Active</p>
                    <p className="text-2xl font-bold text-green-900">
                      {displayOffers.active}
                    </p>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <p className="text-xs text-gray-600 mb-1">Inactive</p>
                    <p className="text-2xl font-bold text-yellow-900">
                      {displayOffers.pending}
                    </p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <p className="text-xs text-gray-600 mb-1">Completed</p>
                    <p className="text-2xl font-bold text-purple-900">
                      {displayOffers.completed}
                    </p>
                  </div>

                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <p className="text-xs text-gray-600 mb-1">Disputed</p>
                    <p className="text-2xl font-bold text-red-900">
                      {displayOffers.disputed}
                    </p>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <p className="text-xs text-gray-600 mb-1">Cancelled</p>
                    <p className="text-2xl font-bold text-orange-900">
                      {displayOffers.cancelled}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-lg border border-indigo-200">
                    <p className="text-sm text-gray-600 mb-2">Success Rate</p>
                    <p className="text-3xl font-bold text-indigo-900">
                      {displayOffers.successRate.toFixed(1)}%
                    </p>
                    <div className="w-full bg-indigo-200 rounded h-2 mt-2">
                      <div
                        className="bg-indigo-600 h-2 rounded"
                        style={{ width: `${displayOffers.successRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-lg border border-emerald-200">
                    <p className="text-sm text-gray-600 mb-2">Average Value</p>
                    <p className="text-2xl font-bold text-emerald-900">
                      ₦{displayOffers.averageValue.toLocaleString()}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-sky-50 to-sky-100 p-4 rounded-lg border border-sky-200">
                    <p className="text-sm text-gray-600 mb-2">Total Value</p>
                    <p className="text-2xl font-bold text-sky-900">
                      ₦{displayOffers.totalValue.toLocaleString()}
                    </p>
                  </div>
                </div>
              </>
            )}
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="statistics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Offer Statistics
                </h4>
                <div className="space-y-1 text-sm bg-gray-50 p-4 rounded">
                  <p className="flex justify-between">
                    <span className="text-gray-600">Total Made:</span>
                    <span className="font-medium">
                      {offers.statistics.totalMade}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Total Received:</span>
                    <span className="font-medium">
                      {offers.statistics.totalReceived}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Acceptance Rate:</span>
                    <span className="font-medium text-green-600">
                      {offers.statistics.acceptanceRate.toFixed(1)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Rejection Rate:</span>
                    <span className="font-medium text-red-600">
                      {offers.statistics.rejectionRate.toFixed(1)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Avg Response Time:</span>
                    <span className="font-medium">
                      {offers.statistics.averageResponseTime} hours
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">By Asset Type</h4>
                <div className="space-y-2">
                  {offers.statistics.byAssetType.map((assetType, idx) => (
                    <div key={idx} className="text-sm bg-gray-50 p-2 rounded">
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">
                          {assetType.assetType}
                        </span>
                        <span className="text-gray-600">{assetType.count}</span>
                      </div>
                      <p className="text-xs text-gray-500">
                        {formatCurrency(assetType.value)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Top Offered Assets
                </h4>
                <div className="space-y-2">
                  {offers.statistics.topOfferedAssets.map((asset, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
                    >
                      <div>
                        <p className="font-medium">{asset.assetId}</p>
                        <p className="text-xs text-gray-500">
                          {asset.assetName}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{asset.count} offers</p>
                        <p className="text-xs text-gray-600">
                          {formatCurrency(asset.totalValue)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Top Requested Assets
                </h4>
                <div className="space-y-2">
                  {offers.statistics.topRequestedAssets.map((asset, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded"
                    >
                      <div>
                        <p className="font-medium">{asset.assetId}</p>
                        <p className="text-xs text-gray-500">
                          {asset.assetName}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{asset.count} requests</p>
                        <p className="text-xs text-gray-600">
                          {formatCurrency(asset.totalValue)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Offers List Tabs */}
          {["all", "active", "inactive"].map((tabValue) => {
            const isAllTab = tabValue === "all";
            const emptyLabel = tabValue === "all" ? "" : tabValue === "active" ? "active" : "inactive";
            const currentTabKey = tabKeyFromValue(tabValue)!;

            return (
              <TabsContent key={tabValue} value={tabValue} className="space-y-4">
                {loadingByTab[currentTabKey] ? (
                  <div className="space-y-2">
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-10 bg-gray-100 animate-pulse rounded"
                      />
                    ))}
                  </div>
                ) : errorByTab[currentTabKey] ? (
                  <div className="text-center py-8 text-gray-500">
                    {errorByTab[currentTabKey]}
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200 bg-gray-50">
                            <th className="text-left py-2 px-4 font-semibold">
                              Name
                            </th>
                            <th className="text-left py-2 px-4 font-semibold">
                              Symbol
                            </th>
                            <th className="text-right py-2 px-4 font-semibold">
                              Quantity
                            </th>
                            <th className="text-right py-2 px-4 font-semibold">
                              Price
                            </th>
                            <th className="text-right py-2 px-4 font-semibold">
                              Market Price
                            </th>
                            <th className="text-right py-2 px-4 font-semibold">
                              Difference
                            </th>
                            <th className="text-left py-2 px-4 font-semibold">
                              Status
                            </th>
                            <th className="text-left py-2 px-4 font-semibold">
                              Expiration
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredOffers.length > 0 ? (
                            filteredOffers.map((offer) => (
                              <tr
                                key={offer.offerId}
                                className="border-b border-gray-200 hover:bg-gray-50"
                              >
                                <td className="py-3 px-4 font-medium">
                                  {offer.assetName}
                                </td>
                                <td className="py-3 px-4">
                                  <div>
                                    <p className="font-medium">{offer.assetId}</p>
                                  </div>
                                </td>
                                <td className="text-right py-3 px-4">
                                  {offer.quantity.toLocaleString()}
                                </td>
                                <td className="text-right py-3 px-4 font-medium">
                                  {formatCurrency(offer.offeredPrice)}
                                </td>
                                <td className="text-right py-3 px-4 font-medium">
                                  {formatCurrency(offer.currentMarketPrice)}
                                </td>
                                <td
                                  className={`text-right py-3 px-4 font-medium ${offer.priceDifference >= 0 ? "text-green-600" : "text-red-600"}`}
                                >
                                  {offer.priceDifference >= 0 ? "+" : ""}
                                  {offer.priceDifference.toFixed(2)}%
                                </td>
                                <td className="py-3 px-4">
                                  <StatusBadge
                                    variant={getOfferStatusColor(offer.status)}
                                  >
                                    {offer.status.replace(/_/g, " ").toUpperCase()}
                                  </StatusBadge>
                                </td>
                                <td className="py-3 px-4 text-gray-600 text-xs">
                                  {new Date(offer.expirationDate).toLocaleDateString()}
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td
                                colSpan={8}
                                className="py-8 text-center text-gray-500"
                              >
                                There are currently no offers with this status
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    <div className="text-center py-3 text-sm text-gray-600">
                      {loadingMoreByTab[currentTabKey] ? (
                        "Fetching more offers..."
                      ) : hasMoreByTab[currentTabKey] ? (
                        "Scroll to load more offers..."
                      ) : (
                        "All offers fetched for this filter."
                      )}
                    </div>

                    <div ref={loadMoreRef} className="h-1" />
                  </>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </CardContent>
    </Card>
  );
};
