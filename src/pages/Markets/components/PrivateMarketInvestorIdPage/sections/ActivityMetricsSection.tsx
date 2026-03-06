import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ActivityMetrics } from "../types";
import { Activity, TrendingUp, Clock } from "lucide-react";

interface ActivityMetricsSectionProps {
  activityMetrics: ActivityMetrics;
}

export const ActivityMetricsSection: React.FC<ActivityMetricsSectionProps> = ({
  activityMetrics,
}) => {
  return (
    <Card className="border-l-4 border-l-rose-500">
      <CardHeader className="pb-3">
        <CardTitle>Activity Metrics</CardTitle>
        <CardDescription>
          Platform engagement and usage analytics
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-rose-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Engagement Score
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {activityMetrics.engagementScore}/100
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-rose-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Platform Time
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {Math.floor(activityMetrics.platformTimeSpent / 60)}h{" "}
              {activityMetrics.platformTimeSpent % 60}m
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-rose-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Avg. Trade Size
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              ₦{(activityMetrics.averageTradeSize / 1000000).toFixed(1)}M
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Trades/Month
            </p>
            <p className="text-2xl font-bold text-foreground">
              {activityMetrics.tradesPerMonth}
            </p>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="p-4 rounded-lg bg-rose-50/50 border border-rose-200/30 dark:bg-rose-950/20">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Active Sessions
          </p>
          <p className="text-3xl font-bold text-rose-600 dark:text-rose-400">
            {activityMetrics.activeSessionCount}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Currently logged in devices/sessions
          </p>
        </div>

        {/* Feature Usage */}
        {activityMetrics.featureUsage.length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-3">Top Features</h3>
            <div className="space-y-3">
              {activityMetrics.featureUsage.map((usage, idx) => (
                <div key={idx} className="p-3 rounded-lg border border-border">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <p className="font-medium text-foreground">
                      {usage.feature}
                    </p>
                    <span className="text-sm font-semibold text-foreground">
                      {usage.usageCount}x
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Last used: {new Date(usage.lastUsed).toLocaleDateString()}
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
