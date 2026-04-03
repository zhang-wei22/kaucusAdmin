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
import type { OffersSection as OffersSectionType } from "@/features/dealers/types/dealer-detail.types";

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

  const [allOffers, setAllOffers] = useState<Offer[]>([]);
  const [allOffersPage, setAllOffersPage] = useState(1);
  const [allOffersTotal, setAllOffersTotal] = useState<number | null>(null);
  const [allOffersLoading, setAllOffersLoading] = useState(false);
  const [allOffersLoadingMore, setAllOffersLoadingMore] = useState(false);
  const [allOffersHasMore, setAllOffersHasMore] = useState(true);
  const [allOffersError, setAllOffersError] = useState<string | null>(null);
  const [allOffersInitialized, setAllOffersInitialized] = useState(false);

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

  const fetchAllOffers = useCallback(
    async (page = 1): Promise<void> => {
      if (!id || (!allOffersHasMore && page !== 1)) return;
      if (allOffersLoading || allOffersLoadingMore) return;

      const limit = 15;
      const isFirstFetch = page === 1;

      if (isFirstFetch) {
        setAllOffersLoading(true);
        setAllOffersError(null);
      } else {
        setAllOffersLoadingMore(true);
      }

      try {
        const response = await new ApiClient("broker").get<AllOffersApiResponse>(
          `/admin/company/dealers/${id}/offers/all-offers?page=${page}&limit=${limit}`
        );

        const receivedData = response.data.data.map(convertApiOfferToInternal);
        setAllOffers((prev) => (isFirstFetch ? receivedData : [...prev, ...receivedData]));
        setAllOffersPage(page);
        setAllOffersTotal(response.data.meta.total);

        const totalPages = response.data.meta.total_pages;
        setAllOffersHasMore(page < totalPages);
        setAllOffersInitialized(true);
      } catch (error) {
        console.error("Failed to fetch all offers:", error);
        setAllOffersError("Failed to load all offers");
      } finally {
        if (isFirstFetch) {
          setAllOffersLoading(false);
        } else {
          setAllOffersLoadingMore(false);
        }
      }
    },
    [id, allOffersHasMore, allOffersLoading, allOffersLoadingMore]
  );

  useEffect(() => {
    if (!id) return;

    setAllOffers([]);
    setAllOffersPage(1);
    setAllOffersTotal(null);
    setAllOffersHasMore(true);
    setAllOffersError(null);
    setAllOffersInitialized(false);
  }, [id]);

  useEffect(() => {
    if (activeTab === "all" && !allOffersInitialized) {
      fetchAllOffers(1);
    }
  }, [activeTab, allOffersInitialized, fetchAllOffers]);

  useEffect(() => {
    if (!loadMoreRef.current || activeTab !== "all" || allOffersLoading || allOffersLoadingMore || !allOffersHasMore) {
      return;
    }

    const loadMoreObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && allOffersHasMore && !allOffersLoadingMore && !allOffersLoading) {
          fetchAllOffers(allOffersPage + 1);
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
  }, [activeTab, allOffersPage, allOffersHasMore, allOffersLoading, allOffersLoadingMore, fetchAllOffers]);

  const filteredOffers =
    activeTab === "all"
      ? allOffers
      : activeTab === "active"
      ? offers.offers.filter((o) => o.status === "active")
      : activeTab === "disputes"
      ? offers.offers.filter((o) => o.status === "disputed")
      : offers.offers;

  return (
    <Card ref={observerRef}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          Offers Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="all">
              All Offers ({allOffersTotal !== null ? allOffersTotal : offers.total})
            </TabsTrigger>
            <TabsTrigger value="active">Active ({offers.active})</TabsTrigger>
            <TabsTrigger value="disputes">
              Disputes ({offers.disputed})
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
              <div className="text-center py-8 text-red-600">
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
          {["all", "active", "disputes"].map((tabValue) => {
            const isAllTab = tabValue === "all";

            return (
              <TabsContent key={tabValue} value={tabValue} className="space-y-4">
                {isAllTab && allOffersLoading ? (
                  <div className="space-y-2">
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-10 bg-gray-100 animate-pulse rounded"
                      />
                    ))}
                  </div>
                ) : isAllTab && allOffersError ? (
                  <div className="text-center py-8 text-red-600">
                    {allOffersError}
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200 bg-gray-50">
                            <th className="text-left py-2 px-4 font-semibold">
                              Offer ID
                            </th>
                            <th className="text-left py-2 px-4 font-semibold">
                              Asset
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
                                  {offer.offerId}
                                </td>
                                <td className="py-3 px-4">
                                  <div>
                                    <p className="font-medium">{offer.assetId}</p>
                                    <p className="text-xs text-gray-500">
                                      {offer.assetName}
                                    </p>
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
                                No {isAllTab ? "" : tabValue} offers found
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {isAllTab && (
                      <div className="text-center py-3 text-sm text-gray-600">
                        {allOffersLoadingMore
                          ? "Fetching more offers..."
                          : allOffersHasMore
                          ? "Scroll to load more offers..."
                          : "All offers fetched."
                        }
                      </div>
                    )}

                    {isAllTab && <div ref={loadMoreRef} className="h-1" />}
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
