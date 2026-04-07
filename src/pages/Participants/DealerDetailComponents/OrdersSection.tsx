/**
 * Orders Section Component
 * Displays orders overview, statistics, and order list with filtering
 * Responsibility: Orders management and visualization
 */

import { BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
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
import { useState, useEffect, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import ApiClient from "@/exchange/client";
import type { OrdersSection as OrdersSectionType } from "@/features/dealers/types/dealer-detail.types";

interface OrdersSectionComponentProps {
  orders: OrdersSectionType;
}

interface OrdersOverviewApiResponse {
  data: {
    active_orders: number;
    average_value: string;
    buy_orders: number;
    buy_sell_ratio: string;
    completed_bargains: number;
    failed_bargains: number;
    pending_bargains: number;
    sell_orders: number;
    success_rate: string;
    total_orders: number;
    total_value: string;
  };
}

export const OrdersSection: React.FC<OrdersSectionComponentProps> = ({
  orders,
}) => {
  const { id } = useParams<{ id?: string }>();
  const [activeTab, setActiveTab] = useState("overview");
  const [ordersData, setOrdersData] = useState<OrdersOverviewApiResponse | null>(null);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const observerRef = useRef<HTMLDivElement | null>(null);

  const fetchOrdersData = useCallback(async () => {
    if (!id || ordersLoading || ordersData) return;

    setOrdersLoading(true);
    setOrdersError(null);

    try {
      const response = await new ApiClient("broker").get(
        `/admin/company/dealers/${id}/orders/bargains`
      );
      setOrdersData(response.data);
    } catch (error) {
      console.error("Failed to fetch orders overview:", error);
      setOrdersError("Failed to load orders data");
    } finally {
      setOrdersLoading(false);
    }
  }, [id, ordersLoading, ordersData]);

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
      fetchOrdersData();
    }
  }, [isVisible, activeTab, fetchOrdersData]);

  const displayOrders = {
    ...orders,
    ...(ordersData && {
      total: ordersData.data.total_orders,
      active: ordersData.data.active_orders,
      buyOrders: ordersData.data.buy_orders,
      sellOrders: ordersData.data.sell_orders,
      completed: ordersData.data.completed_bargains,
      pending: ordersData.data.pending_bargains,
      disputed: ordersData.data.failed_bargains,
      successRate: parseFloat(ordersData.data.success_rate),
      averageValue: parseFloat(ordersData.data.average_value),
      totalValue: parseFloat(ordersData.data.total_value),
      statistics: {
        ...orders.statistics,
        buyVsSellRatio: parseFloat(ordersData.data.buy_sell_ratio),
      },
    }),
  };
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(value);
  };

  const getOrderStatusColor = (
    status: string,
  ): "success" | "warning" | "destructive" | "muted" => {
    switch (status) {
      case "filled":
      case "completed":
        return "success";
      case "open":
      case "pending":
      case "partially_filled":
        return "warning";
      case "cancelled":
        return "muted";
      case "disputed":
        return "destructive";
      default:
        return "muted";
    }
  };

  const getOrderTypeColor = (type: string) => {
    switch (type) {
      case "buy":
        return "text-green-600";
      case "sell":
        return "text-red-600";
      case "short":
        return "text-orange-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <Card ref={observerRef}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Orders Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="all">All Orders ({orders.total})</TabsTrigger>
            <TabsTrigger value="active">Active ({orders.active})</TabsTrigger>
            <TabsTrigger value="disputes">
              Disputes ({orders.disputed})
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            {ordersLoading ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {Array.from({ length: 8 }).map((_, idx) => (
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
            ) : ordersError ? (
              <div className="text-center py-8 text-gray-500">
                {ordersError}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <p className="text-xs text-gray-600 mb-1">Total Orders</p>
                    <p className="text-2xl font-bold text-blue-900">
                      {displayOrders.total}
                    </p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-xs text-gray-600 mb-1">Buy Orders</p>
                    <p className="text-2xl font-bold text-green-900">
                      {displayOrders.buyOrders}
                    </p>
                  </div>

                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <p className="text-xs text-gray-600 mb-1">Sell Orders</p>
                    <p className="text-2xl font-bold text-red-900">
                      {displayOrders.sellOrders}
                    </p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <p className="text-xs text-gray-600 mb-1">Ratio (Buy/Sell)</p>
                    <p className="text-2xl font-bold text-purple-900">
                      {displayOrders.statistics.buyVsSellRatio.toFixed(2)}
                    </p>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <p className="text-xs text-gray-600 mb-1">Active</p>
                    <p className="text-2xl font-bold text-yellow-900">
                      {displayOrders.active}
                    </p>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <p className="text-xs text-gray-600 mb-1">Pending</p>
                    <p className="text-2xl font-bold text-orange-900">
                      {displayOrders.pending}
                    </p>
                  </div>

                  <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                    <p className="text-xs text-gray-600 mb-1">Completed</p>
                    <p className="text-2xl font-bold text-indigo-900">
                      {displayOrders.completed}
                    </p>
                  </div>

                  <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                    <p className="text-xs text-gray-600 mb-1">Disputed</p>
                    <p className="text-2xl font-bold text-pink-900">
                      {displayOrders.disputed}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 rounded-lg border border-emerald-200">
                    <p className="text-sm text-gray-600 mb-2">Success Rate</p>
                    <p className="text-3xl font-bold text-emerald-900">
                      {displayOrders.successRate.toFixed(1)}%
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-4 rounded-lg border border-cyan-200">
                    <p className="text-sm text-gray-600 mb-2">Average Value</p>
                    <p className="text-2xl font-bold text-cyan-900">
                      {formatCurrency(displayOrders.averageValue)}
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-violet-50 to-violet-100 p-4 rounded-lg border border-violet-200">
                    <p className="text-sm text-gray-600 mb-2">Total Value</p>
                    <p className="text-2xl font-bold text-violet-900">
                      {formatCurrency(displayOrders.totalValue)}
                    </p>
                  </div>
                </div>
              </>
            )}
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="statistics" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
              {/* Volume Chart */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-700 mb-4">
                  Order Volume (Last 30 Days)
                </h4>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={orders.statistics.volumeOverTime}>
                    <defs>
                      <linearGradient
                        id="colorVolume"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#8b5cf6"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#8b5cf6"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#8b5cf6"
                      fillOpacity={1}
                      fill="url(#colorVolume)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Value Chart */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-700 mb-4">
                  Order Value (Last 30 Days)
                </h4>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={orders.statistics.valueOverTime}>
                    <defs>
                      <linearGradient
                        id="colorValue"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#06b6d4"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#06b6d4"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#06b6d4"
                      fillOpacity={1}
                      fill="url(#colorValue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Fill Metrics</h4>
                <div className="space-y-2 text-sm bg-gray-50 p-4 rounded">
                  <p className="flex justify-between">
                    <span className="text-gray-600">
                      Average Execution Time:
                    </span>
                    <span className="font-medium">
                      {orders.statistics.averageExecutionTime} hours
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Fill Rate:</span>
                    <span className="font-medium text-green-600">
                      {orders.statistics.fillRate.toFixed(1)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Partial Fill Rate:</span>
                    <span className="font-medium text-yellow-600">
                      {orders.statistics.partialFillRate.toFixed(1)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Cancelled Rate:</span>
                    <span className="font-medium text-red-600">
                      {orders.statistics.cancelledRate.toFixed(1)}%
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">By Asset Type</h4>
                <div className="space-y-2">
                  {orders.statistics.byAssetType.map((assetType, idx) => (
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

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Top Traded Assets
                </h4>
                <div className="space-y-2">
                  {orders.statistics.topTradedAssets.map((asset, idx) => (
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
                        <p className="font-medium">{asset.count} orders</p>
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

          {/* Orders List Tabs */}
          {["all", "active", "disputes"].map((tabValue) => (
            <TabsContent key={tabValue} value={tabValue} className="space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left py-2 px-4 font-semibold">
                        Order ID
                      </th>
                      <th className="text-left py-2 px-4 font-semibold">
                        Type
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
                        Value
                      </th>
                      <th className="text-right py-2 px-4 font-semibold">
                        Fill %
                      </th>
                      <th className="text-left py-2 px-4 font-semibold">
                        Status
                      </th>
                      <th className="text-left py-2 px-4 font-semibold">
                        Placed
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.orders && orders.orders.length > 0 ? (
                      orders.orders.map((order) => (
                        <tr
                          key={order.orderId}
                          className="border-b border-gray-200 hover:bg-gray-50"
                        >
                          <td className="py-3 px-4 font-medium">
                            {order.orderId}
                          </td>
                          <td
                            className={`py-3 px-4 font-semibold ${getOrderTypeColor(order.orderType)}`}
                          >
                            {order.orderType.toUpperCase()}
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium">{order.assetId}</p>
                              <p className="text-xs text-gray-500">
                                {order.assetName}
                              </p>
                            </div>
                          </td>
                          <td className="text-right py-3 px-4">
                            {order.quantity.toLocaleString()}
                          </td>
                          <td className="text-right py-3 px-4 font-medium">
                            {formatCurrency(order.pricePerUnit)}
                          </td>
                          <td className="text-right py-3 px-4 font-semibold">
                            {formatCurrency(order.totalOrderValue)}
                          </td>
                          <td className="text-right py-3 px-4">
                            <div>
                              <p className="font-medium">
                                {order.filledQuantity > 0
                                  ? Math.round(
                                      (order.filledQuantity / order.quantity) *
                                        100,
                                    )
                                  : 0}
                                %
                              </p>
                              <p className="text-xs text-gray-500">
                                {order.filledQuantity.toLocaleString()} /{" "}
                                {order.quantity.toLocaleString()}
                              </p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <StatusBadge
                              variant={getOrderStatusColor(order.status)}
                            >
                              {order.status.replace(/_/g, " ").toUpperCase()}
                            </StatusBadge>
                          </td>
                          <td className="py-3 px-4 text-gray-600 text-xs">
                            {new Date(order.placedDate).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={9}
                          className="py-8 text-center text-gray-500"
                        >
                          No {tabValue === "all" ? "" : tabValue} orders found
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
