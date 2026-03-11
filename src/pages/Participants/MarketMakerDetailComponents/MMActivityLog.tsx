/**
 * MM Activity Log Component
 * Displays recent transactions, audit trail, and performance history
 * Responsibility: Activity logging and transaction history display
 */

import { History, Activity, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { ActivityLog } from "@/features/market-makers/types/market-maker-detail.types";

interface MMActivityLogProps {
  activityLog: ActivityLog;
}

export const MMActivityLog: React.FC<MMActivityLogProps> = ({
  activityLog,
}) => {
  const { recentTransactions, auditTrail, performanceHistory } = activityLog;

  const getTransactionTypeColor = (type: string) => {
    switch (type) {
      case "trade":
        return "bg-blue-100 text-blue-700";
      case "quote_change":
        return "bg-green-100 text-green-700";
      case "position_update":
        return "bg-purple-100 text-purple-700";
      case "system_event":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "trade":
        return "💱";
      case "quote_change":
        return "📊";
      case "position_update":
        return "📈";
      case "system_event":
        return "⚙️";
      default:
        return "•";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <History size={20} />
          Activity Log & Audit Trail
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="transactions" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="transactions">Recent Activity</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail</TabsTrigger>
            <TabsTrigger value="performance">Performance History</TabsTrigger>
          </TabsList>

          {/* Recent Transactions Tab */}
          <TabsContent value="transactions" className="space-y-3">
            {recentTransactions.length === 0 ? (
              <div className="text-center py-8">
                <Activity className="mx-auto text-gray-400 mb-3" size={32} />
                <p className="text-gray-600">No recent transactions</p>
              </div>
            ) : (
              recentTransactions.map((tx, idx) => (
                <div
                  key={idx}
                  className="p-4 border rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-start gap-3">
                      <span className="text-xl">
                        {getTransactionIcon(tx.type)}
                      </span>
                      <div>
                        <p className="font-bold text-sm">{tx.description}</p>
                        <p className="text-xs text-gray-600">
                          {new Date(tx.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold capitalize ${getTransactionTypeColor(tx.type)}`}
                    >
                      {tx.type.replace(/_/g, " ")}
                    </span>
                  </div>

                  {Object.keys(tx.details).length > 0 && (
                    <div className="ml-8 mt-2 p-2 bg-gray-50 rounded text-xs text-gray-600">
                      {Object.entries(tx.details).map(([key, value]) => (
                        <p key={key}>
                          <span className="font-medium">{key}:</span>{" "}
                          {typeof value === "number"
                            ? value.toLocaleString()
                            : String(value)}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </TabsContent>

          {/* Audit Trail Tab */}
          <TabsContent value="audit" className="space-y-3">
            {auditTrail.length === 0 ? (
              <div className="text-center py-8">
                <Clock className="mx-auto text-gray-400 mb-3" size={32} />
                <p className="text-gray-600">No audit entries</p>
              </div>
            ) : (
              auditTrail.map((entry, idx) => (
                <div key={idx} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-sm">{entry.action}</p>
                      <p className="text-xs text-gray-600">
                        {new Date(entry.timestamp).toLocaleString()}
                      </p>
                    </div>
                    {entry.user && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                        {entry.user}
                      </span>
                    )}
                  </div>

                  {Object.keys(entry.details).length > 0 && (
                    <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-gray-600 space-y-1">
                      {Object.entries(entry.details).map(([key, value]) => (
                        <p key={key}>
                          <span className="font-medium">{key}:</span>{" "}
                          {typeof value === "number"
                            ? value.toLocaleString()
                            : String(value)}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </TabsContent>

          {/* Performance History Tab */}
          <TabsContent value="performance" className="space-y-4">
            {/* Daily Metrics Chart */}
            <div>
              <h4 className="text-sm font-bold mb-3">P&L Trend</h4>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={performanceHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis
                    label={{
                      value: "P&L ($)",
                      angle: -90,
                      position: "insideLeft",
                    }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                  />
                  <Tooltip
                    formatter={(value: number) => [
                      `$${(value / 1000).toFixed(0)}K`,
                      "P&L",
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="pnl"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: "#3b82f6", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Metrics Chart */}
            <div>
              <h4 className="text-sm font-bold mb-3">Key Metrics Trend</h4>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={performanceHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis
                    yAxisId="left"
                    label={{
                      value: "Spreads ($)",
                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    label={{
                      value: "Volume (M)",
                      angle: 90,
                      position: "insideRight",
                    }}
                    tickFormatter={(value) => `$${value.toFixed(0)}M`}
                  />
                  <Tooltip />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="spreads"
                    fill="#fbbf24"
                    stroke="#f59e0b"
                    fillOpacity={0.6}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="volume"
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Daily Summary Table */}
            <div className="p-4 bg-gray-50 rounded-lg border">
              <h4 className="text-sm font-bold mb-3">Daily Performance</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-2 font-medium">Date</th>
                      <th className="text-left py-2 px-2 font-medium">
                        Spreads
                      </th>
                      <th className="text-left py-2 px-2 font-medium">
                        Volume
                      </th>
                      <th className="text-left py-2 px-2 font-medium">P&L</th>
                      <th className="text-left py-2 px-2 font-medium">
                        Exec Quality
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {performanceHistory.map((day, idx) => (
                      <tr
                        key={idx}
                        className="border-b last:border-0 hover:bg-white"
                      >
                        <td className="py-2 px-2 font-medium">{day.date}</td>
                        <td className="py-2 px-2">${day.spreads.toFixed(4)}</td>
                        <td className="py-2 px-2">
                          ${(day.volume / 1000000).toFixed(0)}M
                        </td>
                        <td className="py-2 px-2 font-bold text-green-600">
                          ${(day.pnl / 1000).toFixed(0)}K
                        </td>
                        <td className="py-2 px-2">
                          {day.executionQuality.toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
