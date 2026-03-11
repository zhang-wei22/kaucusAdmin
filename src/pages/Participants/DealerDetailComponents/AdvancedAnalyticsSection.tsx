/**
 * Advanced Analytics & Dashboards Section (Phase 3)
 * Displays predictive analytics, anomaly detection, and behavior analysis
 * Responsibility: Advanced analytical insights
 */

import { TrendingUp, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { StatusBadge } from "@/components/ui/status-badge";
import type { AdvancedAnalytics } from "@/features/dealers/types/dealer-detail.types";

interface AdvancedAnalyticsSectionProps {
  analytics?: AdvancedAnalytics;
}

export const AdvancedAnalyticsSection: React.FC<
  AdvancedAnalyticsSectionProps
> = ({ analytics }) => {
  if (!analytics) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Advanced Analytics & Dashboards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
            <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">Analytics data not available</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const riskColor =
    analytics.predictedRisk < 30
      ? "text-green-600"
      : analytics.predictedRisk < 60
        ? "text-orange-600"
        : "text-red-600";

  const anomalyColor =
    analytics.anomalyDetectionScore < 20
      ? "bg-green-50 border-green-200"
      : analytics.anomalyDetectionScore < 50
        ? "bg-yellow-50 border-yellow-200"
        : "bg-red-50 border-red-200";

  // Generate mock trend data with deterministic values
  const trendData = Array.from({ length: 30 }, (_, i) => {
    const baseDate = new Date(2024, 2, 1);
    const targetDate = new Date(baseDate);
    targetDate.setDate(targetDate.getDate() + i);
    return {
      date: targetDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      score: 50 + i,
      predictedScore: 48 + i,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Advanced Analytics & Dashboards
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="behavior">Behavior</TabsTrigger>
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
            <TabsTrigger value="correlation">Correlation</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                <p className="text-xs text-gray-600 mb-2">
                  Predicted Risk Score
                </p>
                <p className={`text-3xl font-bold ${riskColor}`}>
                  {analytics.predictedRisk}%
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {analytics.predictedRisk < 30
                    ? "Low risk"
                    : analytics.predictedRisk < 60
                      ? "Medium risk"
                      : "High risk"}
                </p>
              </div>

              <div className={`${anomalyColor} p-4 rounded-lg border`}>
                <p className="text-xs text-gray-600 mb-2">Anomaly Detection</p>
                <p className="text-3xl font-bold text-gray-900">
                  {analytics.anomalyDetectionScore}%
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {analytics.anomalyDetectionScore < 20
                    ? "Normal"
                    : analytics.anomalyDetectionScore < 50
                      ? "Unusual"
                      : "Suspicious"}
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                <p className="text-xs text-gray-600 mb-2">Custom Metrics</p>
                <p className="text-3xl font-bold text-gray-900">
                  {analytics.customMetrics.length}
                </p>
                <p className="text-xs text-gray-500 mt-2">Active metrics</p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-4">
                Risk Trend (30 Days)
              </h4>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorScore)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          {/* Behavior Tab */}
          <TabsContent value="behavior" className="space-y-4">
            <div className="space-y-3">
              {analytics.behaviorAnalysis.map((behavior) => (
                <div
                  key={behavior.metric}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-gray-900">
                      {behavior.metric}
                    </p>
                    <StatusBadge
                      variant={
                        behavior.trend === "increasing"
                          ? "warning"
                          : behavior.trend === "decreasing"
                            ? "success"
                            : "muted"
                      }
                    >
                      {behavior.trend.charAt(0).toUpperCase() +
                        behavior.trend.slice(1)}
                    </StatusBadge>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-white rounded border border-gray-200 h-2">
                      <div
                        className={`h-2 rounded ${
                          behavior.score > 70
                            ? "bg-red-600"
                            : behavior.score > 40
                              ? "bg-yellow-600"
                              : "bg-green-600"
                        }`}
                        style={{ width: `${behavior.score}%` }}
                      />
                    </div>
                    <p className="text-sm font-semibold text-gray-900 w-12">
                      {behavior.score}%
                    </p>
                  </div>

                  <p className="text-xs text-gray-500 mt-2">
                    Updated:{" "}
                    {new Date(behavior.lastUpdated).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Predictions Tab */}
          <TabsContent value="predictions" className="space-y-4">
            <div className="space-y-3">
              {analytics.predictiveTrends.map((trend, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-gray-900">
                        {trend.prediction}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {trend.timeframe}
                      </p>
                    </div>
                    <StatusBadge
                      variant={
                        trend.impact === "positive"
                          ? "success"
                          : trend.impact === "negative"
                            ? "destructive"
                            : "muted"
                      }
                    >
                      {trend.impact.charAt(0).toUpperCase() +
                        trend.impact.slice(1)}
                    </StatusBadge>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600">Confidence:</span>
                    <div className="flex-1 bg-white rounded border border-gray-200 h-2">
                      <div
                        className="h-2 rounded bg-blue-600"
                        style={{ width: `${trend.confidence}%` }}
                      />
                    </div>
                    <p className="text-sm font-semibold text-gray-900 w-12">
                      {trend.confidence}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Correlation Tab */}
          <TabsContent value="correlation" className="space-y-4">
            <div className="space-y-3">
              {analytics.correlationAnalysis.map((corr, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium text-gray-900">
                        {corr.asset1} ↔ {corr.asset2}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Significance: {(corr.significance * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600">Correlation:</span>
                    <div className="flex-1 bg-white rounded border border-gray-200 h-2">
                      <div
                        className={`h-2 rounded ${
                          Math.abs(corr.correlationCoefficient) > 0.7
                            ? "bg-red-600"
                            : Math.abs(corr.correlationCoefficient) > 0.4
                              ? "bg-yellow-600"
                              : "bg-green-600"
                        }`}
                        style={{
                          width: `${Math.abs(corr.correlationCoefficient) * 100}%`,
                        }}
                      />
                    </div>
                    <p className="text-sm font-semibold text-gray-900 w-16">
                      {corr.correlationCoefficient.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Custom Metrics Summary */}
        {analytics.customMetrics.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="font-semibold text-gray-700 mb-4">
              Custom Metrics Status
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {analytics.customMetrics.map((metric) => (
                <div key={metric.name} className="text-center">
                  <p className="text-2xl font-bold text-gray-900">
                    {metric.value}
                    <span className="text-sm ml-1">{metric.unit}</span>
                  </p>
                  <p className="text-xs text-gray-600 mt-1">{metric.name}</p>
                  <p
                    className={`text-xs mt-1 ${
                      metric.status === "normal"
                        ? "text-green-600"
                        : metric.status === "warning"
                          ? "text-orange-600"
                          : "text-red-600"
                    }`}
                  >
                    {metric.status.charAt(0).toUpperCase() +
                      metric.status.slice(1)}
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
