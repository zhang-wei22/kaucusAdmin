/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  DollarSign,
  ShoppingCart,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  BarChart3,
  Briefcase,
} from "lucide-react";
import OrderDetailModal from "./components/OrderDetailModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  mockApi,
  type Participant,
  type DealerOrder,
  // type ChartDataPoint,
} from "@/lib/mock-data";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  GET_DEALER_DETAIL,
  GET_ORDER_DEALERS,
} from "@/features/dealers/lib/DealersApi";
import type {
  DealerDetailResponse,
  OrdersResponse,
  Orders,
} from "@/features/dealers/lib/dealers.types";

export default function DealerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [entity, setEntity] = useState<Participant | null>(null);
  const [dealer, setDealer] = useState<DealerDetailResponse["data"]>(null);
  const [orders, setOrders] = useState<Orders[]>([]);
  const [volumeData, setVolumeData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedOrder, setSelectedOrder] = useState<Orders | null>(null);
  const [showOrderDetail, setShowOrderDetail] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        // Fetch dealer details from API
        const dealerResponse = await GET_DEALER_DETAIL(id);

        if (dealerResponse?.data) {
          setDealer(dealerResponse.data);
          console.log("Set dealer:", dealerResponse.data);
        }

        // For other data, still use mock API
        const [entityData, chartData] = await Promise.all([
          mockApi.getParticipantById(id),
          mockApi.getVolumeChartData(),
        ]);

        setEntity(entityData || null);
        setVolumeData(chartData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  useEffect(() => {
    const fetchOrderDealers = async () => {
      if (!id) return;
      setIsLoading(true);

      try {
        const orderDealerResponse = await GET_ORDER_DEALERS(id, {
          page: 1,
          limit: 20,
        } as any);

        if (orderDealerResponse?.data) {
          setOrders(orderDealerResponse.data);
        } else {
          setOrders([]);
        }
      } catch (error) {
        console.log("Error fetching orders:", error);
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrderDealers();
  }, [id]);

  const getOrderStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={16} className="text-success" />;
      case "cancelled":
        return <XCircle size={16} className="text-destructive" />;
      case "pending":
        return <Clock size={16} className="text-warning" />;
      case "failed":
        return <AlertTriangle size={16} className="text-destructive" />;
      default:
        return <Clock size={16} className="text-muted-foreground" />;
    }
  };

  // Stats calculations
  const pendingOrders = orders.filter((o) => o.status === "pending");
  const completedOrders = orders.filter((o) => o.status === "completed");
  const cancelledOrders = orders.filter((o) => o.status === "cancelled");
  const disputeOrders = orders.filter((o) => o.status === "dispute");
  const totalVolume = orders.reduce((acc, o) => acc + o.total, 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!dealer && !entity) {
    return (
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        <div className="text-center py-12">
          <Building2 className="mx-auto text-muted-foreground mb-4" size={48} />
          <p className="text-muted-foreground">Dealer not found</p>
          <Link
            to="/participants/dealers"
            className="text-primary hover:underline mt-2 inline-block"
          >
            Back to Dealers
          </Link>
        </div>
      </div>
    );
  }

  // Use dealer data if available, otherwise fall back to entity
  // const displayData = dealer || entity;

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <Link
          to="/participants/dealers"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Dealers
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-4 rounded-xl bg-primary/10">
              <Building2 size={32} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">
                {dealer?.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <StatusBadge variant={getStatusVariant(dealer?.status)} dot>
                  {dealer?.status}
                </StatusBadge>
                <StatusBadge
                  variant={getStatusVariant(dealer?.kyc?.verification_status)}
                >
                  {dealer?.kyc?.verification_status.charAt(0).toUpperCase() +
                    dealer?.kyc?.verification_status.slice(1)}
                </StatusBadge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin size={14} />
                  {dealer?.country}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {dealer?.registration_number}
            </span>
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {dealer?.member_id}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <Clock size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {pendingOrders.length}
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <CheckCircle size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {completedOrders.length}
                </p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-muted">
                <XCircle size={20} className="text-muted-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {cancelledOrders.length}
                </p>
                <p className="text-sm text-muted-foreground">Cancelled</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-destructive/10">
                <AlertTriangle size={20} className="text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {disputeOrders.length}
                </p>
                <p className="text-sm text-muted-foreground">Disputes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <DollarSign size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ₦{(totalVolume / 1000).toFixed(1)}K
                </p>
                <p className="text-sm text-muted-foreground">Volume</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="overview"
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className="w-full justify-start">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">All Orders</TabsTrigger>
          <TabsTrigger value="disputes">Disputes</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Overview Tab - Enhanced */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-muted-foreground" />
                  <span className="text-sm">
                    {dealer?.contact_information?.contact_email}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-muted-foreground" />
                  <span className="text-sm">
                    {dealer?.contact_information?.contact_phone}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-muted-foreground" />
                  <span className="text-sm">
                    {dealer?.contact_information?.address}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Business Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Briefcase size={20} />
                  Business Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Total Orders
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      {orders.length}
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Success Rate
                    </p>
                    <p className="text-xl font-bold text-success">
                      {orders.length > 0
                        ? (
                            (completedOrders.length / orders.length) *
                            100
                          ).toFixed(0)
                        : 0}
                      %
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Failed Rate
                    </p>
                    <p
                      className={`text-xl font-bold ${disputeOrders.length > 0 ? "text-destructive" : "text-success"}`}
                    >
                      {orders.length > 0
                        ? (
                            (disputeOrders.length / orders.length) *
                            100
                          ).toFixed(1)
                        : 0}
                      %
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      Avg Order Value
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      ₦
                      {orders.length > 0
                        ? (totalVolume / orders.length).toFixed(0)
                        : 0}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Volume Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 size={20} />
                  Trading Volume
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={volumeData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        className="stroke-muted"
                      />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) =>
                          new Date(value).toLocaleDateString("en-US", {
                            day: "numeric",
                          })
                        }
                        className="text-muted-foreground text-xs"
                      />
                      <YAxis
                        tickFormatter={(value) =>
                          `₦${(value / 1000000).toFixed(1)}M`
                        }
                        className="text-muted-foreground text-xs"
                      />
                      <Tooltip
                        formatter={(value: number) => [
                          `₦${(value / 1000000).toFixed(2)}M`,
                          "Volume",
                        ]}
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary) / 0.2)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                All Orders ({orders.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">No orders yet</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Order ID
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Type
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Asset
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Quantity
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Price
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Total
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Status
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr
                          key={order.order_id}
                          className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                          onClick={() => {
                            setSelectedOrder(order);
                            setShowOrderDetail(true);
                          }}
                        >
                          <td className="py-4 px-4 text-sm font-mono">
                            {order.order_id}
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                order.type === "buy"
                                  ? "bg-success/10 text-success"
                                  : "bg-destructive/10 text-destructive"
                              }`}
                            >
                              {order.type.toUpperCase()}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-medium">
                            {order.asset}
                          </td>
                          <td className="py-4 px-4">
                            {order.quantity.toLocaleString()}
                          </td>
                          <td className="py-4 px-4">
                            ₦{order.price.toFixed(2)}
                          </td>
                          <td className="py-4 px-4 font-medium">
                            ₦{order.total.toLocaleString()}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              {getOrderStatusIcon(order.status)}
                              <StatusBadge
                                variant={getStatusVariant(order.status)}
                              >
                                {order.status}
                              </StatusBadge>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm text-muted-foreground">
                            {new Date(order.date).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Disputes Tab */}
        <TabsContent value="disputes">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle size={20} className="text-destructive" />
                Dispute ({disputeOrders.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {disputeOrders.length === 0 ? (
                <div className="text-center py-12">
                  <CheckCircle
                    className="mx-auto text-success mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">
                    No disputes! All orders are clean.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {disputeOrders.map((order) => (
                    <div
                      key={order.order_id}
                      className="p-4 border border-destructive/30 bg-destructive/5 rounded-xl"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <AlertTriangle
                            size={20}
                            className="text-destructive"
                          />
                          <div>
                            <p className="font-semibold text-foreground">
                              Order #{order.order_id}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {order.type.toUpperCase()} {order.quantity}{" "}
                              {order.asset} @ ₦{order.price}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">
                              Total Value
                            </p>
                            <p className="font-semibold text-foreground">
                              ₦{order.total.toLocaleString()}
                            </p>
                          </div>
                          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                            Resolve
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp size={20} />
                Volume Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={volumeData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="stroke-muted"
                    />
                    <XAxis
                      dataKey="date"
                      tickFormatter={(value) =>
                        new Date(value).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })
                      }
                      className="text-muted-foreground text-xs"
                    />
                    <YAxis
                      tickFormatter={(value) =>
                        `$${(value / 1000000).toFixed(1)}M`
                      }
                      className="text-muted-foreground text-xs"
                    />
                    <Tooltip
                      formatter={(value: number) => [
                        `$${(value / 1000000).toFixed(2)}M`,
                        "Volume",
                      ]}
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary) / 0.2)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Order Detail Modal */}
      {showOrderDetail && selectedOrder && (
        <OrderDetailModal
          order={{
            id: String(selectedOrder.order_id),
            orderType: selectedOrder.type as "buy" | "sell",
            status: (selectedOrder.status === "completed"
              ? "executed"
              : selectedOrder.status) as
              | "pending"
              | "executed"
              | "cancelled"
              | "disputed",
            asset: selectedOrder.asset,
            quantity: selectedOrder.quantity,
            price: selectedOrder.price,
            total: selectedOrder.total,
            currency: "USD",
            createdAt: selectedOrder.date,
            clientId: "",
          }}
          onClose={() => {
            setShowOrderDetail(false);
            setSelectedOrder(null);
          }}
        />
      )}
    </div>
  );
}
