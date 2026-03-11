/**
 * External Integrations Section (Phase 3)
 * Displays connected integrations and data sync status
 * Responsibility: Integration management and monitoring
 */

import {
  Zap,
  Cloud,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  Settings,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Integration } from "@/features/dealers/types/dealer-detail.types";

interface IntegrationsSectionProps {
  integrations?: Integration[];
}

export const IntegrationsSection: React.FC<IntegrationsSectionProps> = ({
  integrations = [],
}) => {
  const activeIntegrations = integrations.filter((i) => i.status === "active");
  const inactiveIntegrations = integrations.filter(
    (i) => i.status === "inactive",
  );
  const errorIntegrations = integrations.filter((i) => i.status === "error");
  const pendingIntegrations = integrations.filter(
    (i) => i.status === "pending",
  );

  const getIntegrationIcon = (provider: string) => {
    const providerLower = provider.toLowerCase();
    if (providerLower === "stripe") return "💳";
    if (providerLower === "aws") return "☁️";
    if (providerLower === "salesforce") return "📊";
    if (providerLower === "zendesk") return "💬";
    if (providerLower === "slack") return "🤖";
    return "🔗";
  };

  const getStatusColor = (
    status: string,
  ): "success" | "warning" | "destructive" | "muted" => {
    switch (status) {
      case "active":
        return "success";
      case "inactive":
        return "muted";
      case "error":
        return "destructive";
      case "pending":
        return "warning";
      default:
        return "muted";
    }
  };

  const getSyncStatusColor = (status: string): string => {
    switch (status) {
      case "success":
        return "text-green-600";
      case "partial":
        return "text-orange-600";
      case "failed":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const totalRecords = integrations.reduce((sum, i) => sum + i.recordCount, 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 justify-between">
          <CardTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5" />
            External Integrations
          </CardTitle>
          <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors">
            <Zap className="w-4 h-4" />
            Add Integration
          </button>
        </div>
      </CardHeader>
      <CardContent>
        {integrations.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
            <Cloud className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No integrations configured</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">
              Connect Your First Integration
            </button>
          </div>
        ) : (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">
                All {integrations.length > 0 && `(${integrations.length})`}
              </TabsTrigger>
              <TabsTrigger value="active">
                Active{" "}
                {activeIntegrations.length > 0 &&
                  `(${activeIntegrations.length})`}
              </TabsTrigger>
              <TabsTrigger value="error">
                Error{" "}
                {errorIntegrations.length > 0 &&
                  `(${errorIntegrations.length})`}
              </TabsTrigger>
              <TabsTrigger value="pending">
                Pending{" "}
                {pendingIntegrations.length > 0 &&
                  `(${pendingIntegrations.length})`}
              </TabsTrigger>
              <TabsTrigger value="inactive">
                Inactive{" "}
                {inactiveIntegrations.length > 0 &&
                  `(${inactiveIntegrations.length})`}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3 mt-4">
              {integrations.map((integration) => (
                <div
                  key={integration.integrationId}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <div className="flex gap-4 items-start mb-4">
                    <div className="flex-shrink-0 text-3xl">
                      {getIntegrationIcon(integration.provider)}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {integration.integrationName}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Provider: {integration.provider}
                          </p>
                        </div>
                        <StatusBadge
                          variant={getStatusColor(integration.status)}
                        >
                          {integration.status.charAt(0).toUpperCase() +
                            integration.status.slice(1)}
                        </StatusBadge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-600 mt-3">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Last sync:{" "}
                          {new Date(integration.lastSync).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <RefreshCw className="w-3 h-3" />
                          Next sync:{" "}
                          {new Date(integration.nextSync).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Records: {integration.recordCount}
                        </div>
                        <div
                          className={`flex items-center gap-1 font-medium ${getSyncStatusColor(
                            integration.syncStatus,
                          )}`}
                        >
                          {integration.syncStatus === "success" ? (
                            <CheckCircle className="w-3 h-3" />
                          ) : (
                            <AlertCircle className="w-3 h-3" />
                          )}
                          {integration.syncStatus.charAt(0).toUpperCase() +
                            integration.syncStatus.slice(1)}
                        </div>
                      </div>
                    </div>

                    <button className="flex-shrink-0 p-2 hover:bg-white rounded transition-colors">
                      <Settings className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                    </button>
                  </div>
                </div>
              ))}
            </TabsContent>

            {["active", "error", "pending", "inactive"].map((status) => {
              const filtered = integrations.filter((i) => i.status === status);
              return (
                <TabsContent
                  key={status}
                  value={status}
                  className="space-y-3 mt-4"
                >
                  {filtered.length === 0 ? (
                    <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                      <Cloud className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600">No {status} integrations</p>
                    </div>
                  ) : (
                    filtered.map((integration) => (
                      <div
                        key={integration.integrationId}
                        className={`p-4 rounded-lg border ${
                          status === "active"
                            ? "bg-green-50 border-green-200"
                            : status === "error"
                              ? "bg-red-50 border-red-200"
                              : status === "pending"
                                ? "bg-yellow-50 border-yellow-200"
                                : "bg-gray-50 border-gray-200"
                        }`}
                      >
                        <div className="flex gap-4 items-start">
                          <div className="flex-shrink-0 text-3xl">
                            {getIntegrationIcon(integration.provider)}
                          </div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div>
                                <p className="font-semibold text-gray-900">
                                  {integration.integrationName}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {integration.provider}
                                </p>
                              </div>
                              <StatusBadge
                                variant={getStatusColor(integration.status)}
                              >
                                {integration.status.charAt(0).toUpperCase() +
                                  integration.status.slice(1)}
                              </StatusBadge>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs text-gray-600 mt-3">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {new Date(
                                  integration.lastSync,
                                ).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                {integration.recordCount} records
                              </span>
                              <span
                                className={`flex items-center gap-1 font-medium ${getSyncStatusColor(
                                  integration.syncStatus,
                                )}`}
                              >
                                {integration.syncStatus === "success" ? (
                                  <CheckCircle className="w-3 h-3" />
                                ) : (
                                  <AlertCircle className="w-3 h-3" />
                                )}
                                {integration.syncStatus}
                              </span>
                            </div>
                          </div>

                          <button className="flex-shrink-0 p-2 hover:bg-white hover:bg-opacity-50 rounded transition-colors">
                            <Settings className="w-5 h-5 text-gray-400" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
        )}

        {integrations.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-200 grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {integrations.length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Total</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {activeIntegrations.length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Active</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">
                {errorIntegrations.length}
              </p>
              <p className="text-xs text-gray-600 mt-1">Errors</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">
                {totalRecords.toLocaleString()}
              </p>
              <p className="text-xs text-gray-600 mt-1">Total Records</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
