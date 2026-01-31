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
  Activity,
  BarChart3,
  PlayCircle,
  PauseCircle,
  Briefcase,
  Globe,
  Users,
  Percent,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  StatusBadge,
  getStatusVariant,
  getLicenseStatusLabel,
} from "@/components/ui/status-badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  mockApi,
  type Participant,
  type MarketMakerPosition,
  type ChartDataPoint,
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

export default function MarketMakerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [entity, setEntity] = useState<Participant | null>(null);
  const [positions, setPositions] = useState<MarketMakerPosition[]>([]);
  const [volumeData, setVolumeData] = useState<ChartDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setIsLoading(true);
      try {
        const [entityData, positionsData, chartData] = await Promise.all([
          mockApi.getParticipantById(id),
          mockApi.getMarketMakerPositions(id),
          mockApi.getVolumeChartData(),
        ]);

        setEntity(entityData || null);
        setPositions(positionsData);
        setVolumeData(chartData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Stats calculations
  const activePositions = positions.filter((p) => p.status === "active");
  const pausedPositions = positions.filter((p) => p.status === "paused");
  const totalVolume24h = positions.reduce((acc, p) => acc + p.volume24h, 0);
  const avgSpread =
    positions.length > 0
      ? positions.reduce((acc, p) => acc + p.spread, 0) / positions.length
      : 0;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!entity) {
    return (
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        <div className="text-center py-12">
          <Building2 className="mx-auto text-muted-foreground mb-4" size={48} />
          <p className="text-muted-foreground">Market Maker not found</p>
          <Link
            to="/participants/market-makers"
            className="text-primary hover:underline mt-2 inline-block"
          >
            Back to Market Makers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <Link
          to="/participants/market-makers"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Market Makers
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-4 rounded-xl bg-primary/10">
              <Building2 size={32} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">
                {entity.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <StatusBadge variant={getStatusVariant(entity.status)} dot>
                  {entity.status}
                </StatusBadge>
                <StatusBadge variant={getStatusVariant(entity.licenseStatus)}>
                  {getLicenseStatusLabel(entity.licenseStatus)}
                </StatusBadge>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin size={14} />
                  {entity.jurisdiction}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {entity.KaucusNumber}
            </span>
            <span className="px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
              {entity.accountNumber}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <PlayCircle size={20} className="text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {activePositions.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Active Positions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-warning/10">
                <PauseCircle size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {pausedPositions.length}
                </p>
                <p className="text-sm text-muted-foreground">Paused</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <DollarSign size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${(totalVolume24h / 1000000).toFixed(2)}M
                </p>
                <p className="text-sm text-muted-foreground">24h Volume</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent">
                <Activity size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ${avgSpread.toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">Avg Spread</p>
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
          <TabsTrigger value="positions">Positions</TabsTrigger>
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
                  <span className="text-sm">{entity.contactEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-muted-foreground" />
                  <span className="text-sm">{entity.contactPhone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-muted-foreground" />
                  <span className="text-sm">{entity.address}</span>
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
                    <p className="text-xs text-muted-foreground mb-1">Total Markets</p>
                    <p className="text-xl font-bold text-foreground">{positions.length}</p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Uptime</p>
                    <p className="text-xl font-bold text-success">
                      {positions.length > 0 ? ((activePositions.length / positions.length) * 100).toFixed(0) : 0}%
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Min Spread</p>
                    <p className="text-xl font-bold text-foreground">
                      ${positions.length > 0 ? Math.min(...positions.map(p => p.spread)).toFixed(2) : 0}
                    </p>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Max Spread</p>
                    <p className="text-xl font-bold text-foreground">
                      ${positions.length > 0 ? Math.max(...positions.map(p => p.spread)).toFixed(2) : 0}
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
                  Market Making Volume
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
          </div>
        </TabsContent>

        {/* Positions Tab */}
        <TabsContent value="positions">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                Active Positions ({positions.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {positions.length === 0 ? (
                <div className="text-center py-12">
                  <Activity
                    className="mx-auto text-muted-foreground mb-4"
                    size={48}
                  />
                  <p className="text-muted-foreground">No positions yet</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Market
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Asset
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Bid Price
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Ask Price
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Spread
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          24h Volume
                        </th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {positions.map((position) => (
                        <tr
                          key={position.id}
                          className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                        >
                          <td className="py-4 px-4 font-medium">
                            {position.market}
                          </td>
                          <td className="py-4 px-4 font-medium text-primary">
                            {position.asset}
                          </td>
                          <td className="py-4 px-4 text-success">
                            ${position.bidPrice.toLocaleString()}
                          </td>
                          <td className="py-4 px-4 text-destructive">
                            ${position.askPrice.toLocaleString()}
                          </td>
                          <td className="py-4 px-4">
                            ${position.spread.toFixed(2)}
                          </td>
                          <td className="py-4 px-4">
                            ${(position.volume24h / 1000000).toFixed(2)}M
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              {position.status === "active" ? (
                                <PlayCircle
                                  size={16}
                                  className="text-success"
                                />
                              ) : (
                                <PauseCircle
                                  size={16}
                                  className="text-warning"
                                />
                              )}
                              <StatusBadge
                                variant={getStatusVariant(position.status)}
                              >
                                {position.status}
                              </StatusBadge>
                            </div>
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
    </div>
  );
}
