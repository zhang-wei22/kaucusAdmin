/**
 * MM Communication Component
 * Displays client relationships, contact information, and data feeds
 * Responsibility: Communication and client relationship information
 */

import { Phone, Mail, Users, Database, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Communication } from "@/features/market-makers/types/market-maker-detail.types";

interface MMCommunicationProps {
  communication: Communication;
}

export const MMCommunication: React.FC<MMCommunicationProps> = ({
  communication,
}) => {
  const { clientRelationships, dataFeeds } = communication;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Users size={20} />
          Communication & Support
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="clients" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="clients">Client Relations</TabsTrigger>
            <TabsTrigger value="support">Support & Channels</TabsTrigger>
            <TabsTrigger value="feeds">Data Feeds</TabsTrigger>
          </TabsList>

          {/* Client Relations Tab */}
          <TabsContent value="clients" className="space-y-4">
            {/* Key Accounts */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-bold text-blue-900 mb-3">
                Key Accounts ({clientRelationships.keyAccounts.length})
              </p>
              <div className="space-y-2">
                {clientRelationships.keyAccounts.map((account) => (
                  <div
                    key={account}
                    className="p-3 bg-white rounded border border-blue-100 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                    <span className="text-sm font-medium">{account}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Types */}
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm font-bold text-green-900 mb-3">
                Account Types Served
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {clientRelationships.accountTypes.map((type) => (
                  <div
                    key={type}
                    className="p-2 bg-white rounded border border-green-100 text-sm"
                  >
                    {type}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-4">
            {/* Account Manager */}
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-2">
                <Users size={16} className="text-purple-600" />
                <span className="text-sm font-bold text-purple-900">
                  Primary Account Manager
                </span>
              </div>
              <p className="text-lg font-bold text-purple-600">
                {clientRelationships.primaryAccountManager}
              </p>
            </div>

            {/* Support Channels */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-bold text-blue-900 mb-3">
                Support Channels Available
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {clientRelationships.supportChannels.map((channel) => {
                  let icon = null;
                  if (channel === "Phone") icon = <Phone size={16} />;
                  else if (channel === "Email") icon = <Mail size={16} />;
                  else if (channel.includes("API"))
                    icon = <Database size={16} />;

                  return (
                    <div
                      key={channel}
                      className="p-3 bg-white rounded border border-blue-100 flex items-center gap-2"
                    >
                      {icon && <span className="text-blue-600">{icon}</span>}
                      <span className="text-sm font-medium">{channel}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Escalation Process */}
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-sm font-bold text-orange-900 mb-2">
                Issue Escalation Process
              </p>
              <p className="text-sm text-orange-800">
                {clientRelationships.escalationProcess}
              </p>
            </div>
          </TabsContent>

          {/* Data Feeds Tab */}
          <TabsContent value="feeds" className="space-y-4">
            {dataFeeds.length === 0 ? (
              <div className="text-center py-8">
                <Database className="mx-auto text-gray-400 mb-3" size={32} />
                <p className="text-gray-600">No data feeds configured</p>
              </div>
            ) : (
              <div className="space-y-3">
                {dataFeeds.map((feed) => (
                  <div key={feed.name} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-bold text-sm mb-1">{feed.name}</h4>
                        <p className="text-xs text-gray-600">{feed.type}</p>
                      </div>
                      <StatusBadge
                        variant={
                          feed.availability === "24/7"
                            ? "success"
                            : feed.availability === "trading_hours"
                              ? "warning"
                              : "muted"
                        }
                      >
                        {feed.availability.replace(/_/g, " ").toUpperCase()}
                      </StatusBadge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3">
                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-gray-600">Reliability</p>
                        <p className="text-sm font-bold">
                          {feed.reliability.toFixed(2)}%
                        </p>
                      </div>

                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-gray-600">Data Quality</p>
                        <p className="text-sm font-bold">
                          {feed.dataQuality.toFixed(2)}%
                        </p>
                      </div>

                      <div className="p-2 bg-gray-50 rounded">
                        <p className="text-xs text-gray-600">Historical Data</p>
                        <p className="text-sm font-bold">
                          {feed.historicalDataAvailable
                            ? feed.historicalDataDays
                              ? `${feed.historicalDataDays} days`
                              : "Yes"
                            : "No"}
                        </p>
                      </div>
                    </div>

                    {/* Reliability Indicator */}
                    <div className="flex items-center gap-2">
                      <Eye size={14} className="text-gray-400" />
                      <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
                        <div
                          className={`h-full ${
                            feed.reliability >= 99.9
                              ? "bg-green-600"
                              : feed.reliability >= 99
                                ? "bg-blue-600"
                                : "bg-yellow-600"
                          }`}
                          style={{ width: `${feed.reliability}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-gray-600">
                        {feed.reliability >= 99.9
                          ? "Excellent"
                          : feed.reliability >= 99
                            ? "Good"
                            : "Fair"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
