/**
 * Offers Section Component
 * Displays offers overview, statistics, and offer list with filtering
 * Responsibility: Offers management and visualization
 */

import { ShoppingCart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import type { OffersSection as OffersSectionType } from "@/features/dealers/types/dealer-detail.types";

interface OffersSectionComponentProps {
  offers: OffersSectionType;
}

export const OffersSection: React.FC<OffersSectionComponentProps> = ({
  offers,
}) => {
  const [selectedStatus] = useState<string>("all");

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

  const filteredOffers =
    selectedStatus === "all"
      ? offers.offers
      : offers.offers.filter((o) => o.status === selectedStatus);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          Offers Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="all">All Offers ({offers.total})</TabsTrigger>
            <TabsTrigger value="active">Active ({offers.active})</TabsTrigger>
            <TabsTrigger value="disputes">
              Disputes ({offers.disputed})
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-xs text-gray-600 mb-1">Total Offers</p>
                <p className="text-2xl font-bold text-blue-900">
                  {offers.total}
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-xs text-gray-600 mb-1">Active</p>
                <p className="text-2xl font-bold text-green-900">
                  {offers.active}
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <p className="text-xs text-gray-600 mb-1">Pending</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {offers.pending}
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-xs text-gray-600 mb-1">Completed</p>
                <p className="text-2xl font-bold text-purple-900">
                  {offers.completed}
                </p>
              </div>

              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <p className="text-xs text-gray-600 mb-1">Disputed</p>
                <p className="text-2xl font-bold text-red-900">
                  {offers.disputed}
                </p>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <p className="text-xs text-gray-600 mb-1">Cancelled</p>
                <p className="text-2xl font-bold text-orange-900">
                  {offers.cancelled}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-lg border border-indigo-200">
                <p className="text-sm text-gray-600 mb-2">Success Rate</p>
                <p className="text-3xl font-bold text-indigo-900">
                  {offers.successRate.toFixed(1)}%
                </p>
                <div className="w-full bg-indigo-200 rounded h-2 mt-2">
                  <div
                    className="bg-indigo-600 h-2 rounded"
                    style={{ width: `${offers.successRate}%` }}
                  />
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-lg border border-emerald-200">
                <p className="text-sm text-gray-600 mb-2">Average Value</p>
                <p className="text-2xl font-bold text-emerald-900">
                  {formatCurrency(offers.averageValue)}
                </p>
              </div>

              <div className="bg-gradient-to-br from-sky-50 to-sky-100 p-4 rounded-lg border border-sky-200">
                <p className="text-sm text-gray-600 mb-2">Total Value</p>
                <p className="text-2xl font-bold text-sky-900">
                  {formatCurrency(offers.totalValue)}
                </p>
              </div>
            </div>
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
          {["all", "active", "disputes"].map((tabValue) => (
            <TabsContent key={tabValue} value={tabValue} className="space-y-4">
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
                            {new Date(
                              offer.expirationDate,
                            ).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={8}
                          className="py-8 text-center text-gray-500"
                        >
                          No {tabValue === "all" ? "" : tabValue} offers found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};
