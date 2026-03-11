/**
 * Activity Log & Audit Trail Section
 * Displays comprehensive transaction and system activity history
 * Responsibility: Activity tracking and audit information
 */

import { Clock, LogOut, TrendingUp, Settings, Lock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import type { ActivityLog } from "@/features/dealers/types/dealer-detail.types";

interface ActivityLogSectionProps {
  activityLog: ActivityLog[];
}

export const ActivityLogSection: React.FC<ActivityLogSectionProps> = ({
  activityLog,
}) => {
  const getActivityIcon = (category: string) => {
    switch (category) {
      case "login":
        return <LogOut className="w-4 h-4" />;
      case "transaction":
        return <TrendingUp className="w-4 h-4" />;
      case "account_change":
        return <Settings className="w-4 h-4" />;
      case "access_change":
        return <Lock className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getActivityColor = (
    category: string,
  ): "success" | "warning" | "destructive" | "info" | "muted" => {
    switch (category) {
      case "login":
        return "info";
      case "transaction":
        return "success";
      case "account_change":
        return "warning";
      case "access_change":
        return "destructive";
      default:
        return "muted";
    }
  };

  const getCategoryLabel = (category: string): string => {
    return category
      .replace(/_/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const categoryGroups = Array.from(
    new Set(activityLog.map((log) => log.category)),
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Activity Log & Audit Trail
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            {categoryGroups.map((category) => (
              <TabsTrigger key={category} value={category}>
                {getCategoryLabel(category)}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* All Activity Tab */}
          <TabsContent value="all" className="space-y-3">
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {activityLog.length > 0 ? (
                activityLog.map((log) => (
                  <div
                    key={log.logId}
                    className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex-shrink-0 flex items-start justify-center w-10 h-10 rounded-lg bg-white border border-gray-200">
                      <div className="text-gray-600">
                        {getActivityIcon(log.category)}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="font-medium text-gray-900 text-sm">
                          {log.action}
                        </p>
                        <StatusBadge variant={getActivityColor(log.category)}>
                          {getCategoryLabel(log.category)}
                        </StatusBadge>
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(log.timestamp).toLocaleString()}
                      </p>
                      {log.details && (
                        <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                          {log.details}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-1">
                        By: {log.performedBy}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No activity recorded</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Category-specific tabs */}
          {categoryGroups.map((category) => (
            <TabsContent
              key={`tab-${category}`}
              value={category}
              className="space-y-3"
            >
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {activityLog
                  .filter((log) => log.category === category)
                  .map((log) => (
                    <div
                      key={log.logId}
                      className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex-shrink-0 flex items-start justify-center w-10 h-10 rounded-lg bg-white border border-gray-200">
                        <div className="text-gray-600">
                          {getActivityIcon(log.category)}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className="font-medium text-gray-900 text-sm">
                            {log.action}
                          </p>
                          <StatusBadge variant={getActivityColor(log.category)}>
                            {getCategoryLabel(log.category)}
                          </StatusBadge>
                        </div>
                        <p className="text-xs text-gray-500">
                          {new Date(log.timestamp).toLocaleString()}
                        </p>
                        {log.details && (
                          <p className="text-xs text-gray-600 mt-2 line-clamp-2">
                            {log.details}
                          </p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                          By: {log.performedBy}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Statistics Footer */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {activityLog.length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Total Activities</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {activityLog.filter((log) => log.category === "login").length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Logins</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {
                  activityLog.filter((log) => log.category === "transaction")
                    .length
                }
              </p>
              <p className="text-xs text-gray-600 mt-1">Transactions</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">
                {
                  activityLog.filter((log) => log.category === "access_change")
                    .length
                }
              </p>
              <p className="text-xs text-gray-600 mt-1">Access Changes</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
