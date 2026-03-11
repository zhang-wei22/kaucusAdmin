/**
 * MM Trading Performance Component
 * Displays volume, price performance, and profitability metrics
 * Responsibility: Trading analytics and performance visualization
 */

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Trading } from "@/features/market-makers/types/market-maker-detail.types";

interface MMTradingProps {
  trading: Trading;
}

export const MMTrading: React.FC<MMTradingProps> = ({ trading }) => {
  const { volumeAnalysis, pricePerformance, profitabilityMetrics } = trading;

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Zap size={20} />
          Trading Performance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="volume" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="volume">Volume</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="profitability">Profitability</TabsTrigger>
          </TabsList>

          {/* Volume Tab */}
          <TabsContent value="volume" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-700 mb-1">Share Volume 24h</p>
                <p className="text-lg font-bold">
                  {(volumeAnalysis.shareVolume24h / 1000000).toFixed(0)}M
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-xs text-green-700 mb-1">Dollar Volume 24h</p>
                <p className="text-lg font-bold">
                  ${(volumeAnalysis.dollarVolume24h / 1000000).toFixed(0)}M
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-xs text-purple-700 mb-1">Trade Count 24h</p>
                <p className="text-lg font-bold">
                  {volumeAnalysis.tradeCount24h.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-xs text-orange-700 mb-1">Avg Trade Size</p>
                <p className="text-lg font-bold">
                  {(volumeAnalysis.averageTradeSize / 1000).toFixed(0)}K shares
                </p>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <p className="text-xs text-red-700 mb-1">Largest Trade</p>
                <p className="text-lg font-bold">
                  {(volumeAnalysis.largestTrade / 1000000).toFixed(1)}M
                </p>
              </div>
              <div className="p-3 bg-cyan-50 rounded-lg">
                <p className="text-xs text-cyan-700 mb-1">Volume Trend (30d)</p>
                <p className="text-lg font-bold text-cyan-600">
                  +{volumeAnalysis.volumeTrend30d.toFixed(1)}%
                </p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-bold mb-3">Peak Trading Hours</p>
              <div className="flex flex-wrap gap-2">
                {volumeAnalysis.peakHours.map((hour) => (
                  <span
                    key={hour}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded"
                  >
                    {hour}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm font-bold mb-3">
                Volume Distribution by Asset
              </p>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={volumeAnalysis.volumeByAsset}
                    dataKey="volume"
                    nameKey="asset"
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [
                      `${(value / 1000000).toFixed(2)}M shares`,
                      "Volume",
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={18} className="text-green-600" />
                  <span className="font-bold text-green-900">
                    Execution Quality Score
                  </span>
                </div>
                <p className="text-3xl font-bold text-green-600">
                  {pricePerformance.executionQualityScore.toFixed(1)}/100
                </p>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={18} className="text-blue-600" />
                  <span className="font-bold text-blue-900">
                    Price Improvement
                  </span>
                </div>
                <p className="text-3xl font-bold text-blue-600">
                  {pricePerformance.priceImprovementRatio.toFixed(2)}x
                </p>
                <p className="text-xs text-blue-700 mt-1">Ratio vs NBBO</p>
              </div>

              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown size={18} className="text-orange-600" />
                  <span className="font-bold text-orange-900">
                    Adverse Selection
                  </span>
                </div>
                <p className="text-3xl font-bold text-orange-600">
                  {pricePerformance.adverseSelectionRate.toFixed(1)}%
                </p>
              </div>

              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={18} className="text-purple-600" />
                  <span className="font-bold text-purple-900">
                    Directional Bias
                  </span>
                </div>
                <p className="text-2xl font-bold text-purple-600 capitalize">
                  {pricePerformance.directionalBias}
                </p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-bold mb-2">Reversal Statistics</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600">Reversal Count</p>
                  <p className="text-xl font-bold">
                    {pricePerformance.reversalStats.reversalCount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Reversal Rate</p>
                  <p className="text-xl font-bold">
                    {pricePerformance.reversalStats.reversalPercent.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Profitability Tab */}
          <TabsContent value="profitability" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-xs text-green-700 mb-2">
                  Gross Trading Revenue
                </p>
                <p className="text-2xl font-bold text-green-600">
                  $
                  {(profitabilityMetrics.grossTradingRevenue / 1000000).toFixed(
                    2,
                  )}
                  M
                </p>
              </div>

              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-xs text-red-700 mb-2">Transaction Costs</p>
                <p className="text-2xl font-bold text-red-600">
                  $
                  {(profitabilityMetrics.transactionCosts / 1000000).toFixed(2)}
                  M
                </p>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-700 mb-2">
                  Net Trading Revenue
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  $
                  {(profitabilityMetrics.netTradingRevenue / 1000000).toFixed(
                    2,
                  )}
                  M
                </p>
              </div>

              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-xs text-purple-700 mb-2">
                  Revenue per Quote
                </p>
                <p className="text-2xl font-bold text-purple-600">
                  ${profitabilityMetrics.revenuePerQuote.toFixed(2)}
                </p>
              </div>

              <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
                <p className="text-xs text-cyan-700 mb-2">Win Rate</p>
                <p className="text-2xl font-bold text-cyan-600">
                  {profitabilityMetrics.winRate.toFixed(1)}%
                </p>
              </div>

              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-xs text-orange-700 mb-2">Profit Factor</p>
                <p className="text-2xl font-bold text-orange-600">
                  {profitabilityMetrics.profitFactor.toFixed(2)}x
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm font-bold mb-3">Hourly Profitability</p>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={profitabilityMetrics.profitabilityByHour}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="hour"
                    label={{
                      value: "Hour (ET)",
                      position: "insideBottomRight",
                      offset: -5,
                    }}
                  />
                  <YAxis
                    label={{
                      value: "Revenue ($)",
                      angle: -90,
                      position: "insideLeft",
                    }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                  />
                  <Tooltip
                    formatter={(value: number) => [
                      `$${(value / 1000).toFixed(0)}K`,
                      "Revenue",
                    ]}
                  />
                  <Bar dataKey="revenue" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
