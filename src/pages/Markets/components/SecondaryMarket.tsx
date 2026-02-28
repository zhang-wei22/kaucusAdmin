/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from "react";
import {
  TrendingUp,
  DollarSign,
  Activity,
  ArrowUpDown,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SideDrawer } from "@/components/ui/side-drawer";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  SECONDARY_MARKET,
  GET_SECURITY_DETAIL,
} from "@/features/secondaryMarket/lib/SecondaryMarketApi";
import {
  SecondaryMarketResponse,
  SecurityWrapper,
  SecurityDetailResponse,
} from "@/features/secondaryMarket/lib/secondaryMarket.types";

export default function SecondaryMarket() {
  const [selectedSecurity, setSelectedSecurity] =
    useState<SecurityWrapper | null>(null);
  const [selectedSecurityDetail, setSelectedSecurityDetail] =
    useState<SecurityDetailResponse | null>(null);
  const [marketData, setMarketData] = useState<SecondaryMarketResponse | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    const fetchSecondaryMarket = async () => {
      setIsLoading(true);
      try {
        const data = await SECONDARY_MARKET({
          page: currentPage,
          limit: itemsPerPage,
          securities: [],
          summary: undefined,
          total: 0,
        });

        // Handle the response - it could be wrapped in an array or be the object directly
        const responseData = Array.isArray(data) ? data[0] : data;
        console.log("Secondary Market Data:", responseData);
        setMarketData(responseData || null);
      } catch (error) {
        console.error("Error fetching secondary market:", error);
        setMarketData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSecondaryMarket();
  }, [currentPage]);

  const handleSecurityClick = async (security: SecurityWrapper) => {
    setSelectedSecurity(security);
    setIsLoadingDetail(true);
    try {
      const detail = await GET_SECURITY_DETAIL(security.security.id);
      console.log("Raw API Response:", detail);
      console.log("Detail Market Data:", detail?.market_data);
      console.log("Detail Security:", detail?.security);
      console.log("Detail Chart Data:", detail?.chart_data);
      setSelectedSecurityDetail(detail);
    } catch (error) {
      console.error("Error fetching security detail:", error);
    } finally {
      setIsLoadingDetail(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      {marketData && marketData.summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="hover-lift">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <ArrowUpDown size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {marketData.summary.total_pairs}
                  </p>
                  <p className="text-sm text-muted-foreground">Trading Pairs</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="hover-lift">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <Activity size={20} className="text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {marketData.summary.active_markets}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Active Markets
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="hover-lift">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent">
                  <DollarSign size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    ₦
                    {(marketData.summary.total_volume_24h / 1000000000).toFixed(
                      2,
                    )}
                    B
                  </p>
                  <p className="text-sm text-muted-foreground">24h Volume</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="hover-lift">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-warning/10">
                  <TrendingUp size={20} className="text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {marketData.summary.total_trades_24h.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">24h Trades</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Trading Pairs */}
      <Card>
        <CardHeader>
          <CardTitle>Trading Pairs</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Symbol
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Issuer
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Last Price
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    24h Change
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    24h High
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    24h Low
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Volume
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Trades
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {marketData?.securities?.map((security) => (
                  <tr
                    key={security.security.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-foreground">
                      {security.security.symbol}
                    </td>
                    <td className="py-4 px-4 text-foreground">
                      {security.security.issuer?.brand_name ||
                        security.security.issuer?.legal_name ||
                        "N/A"}
                    </td>
                    <td className="py-4 px-4 font-medium text-foreground">
                      ₦{security.market_data.last_price.toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`font-medium ${
                          security.market_data.price_change_pct > 0
                            ? "text-success"
                            : security.market_data.price_change_pct < 0
                              ? "text-destructive"
                              : "text-muted-foreground"
                        }`}
                      >
                        {security.market_data.price_change_pct > 0 ? "+" : ""}
                        {security.market_data.price_change_pct.toFixed(2)}%
                      </span>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      ₦{security.market_data.high_24h.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      ₦{security.market_data.low_24h.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      ₦
                      {(security.market_data.volume_24h / 1000000000).toFixed(
                        2,
                      )}
                      B
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">
                      {security.market_data.total_trades_24h.toLocaleString()}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge
                        variant={
                          security.security.status === "approved"
                            ? "success"
                            : security.security.status === "halted"
                              ? "warning"
                              : "info"
                        }
                        dot
                      >
                        {security.security.status}
                      </StatusBadge>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleSecurityClick(security)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                      >
                        <Eye size={16} className="text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Security Detail Drawer */}
      <SideDrawer
        isOpen={!!selectedSecurity}
        onClose={() => {
          setSelectedSecurity(null);
          setSelectedSecurityDetail(null);
        }}
        title={
          selectedSecurityDetail?.security?.symbol ||
          selectedSecurity?.security?.symbol ||
          "Security Details"
        }
        subtitle="Secondary Market"
        width="lg"
      >
        {selectedSecurity && selectedSecurityDetail && (
          <div className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-100px)]">
            {/* Price */}
            <Card className="bg-gradient-to-br from-primary/5 to-transparent">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Last Price</p>
                    <p className="text-3xl font-bold text-foreground">
                      ₦
                      {selectedSecurityDetail?.market_data?.last_price?.toLocaleString() ||
                        "N/A"}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-lg font-semibold ${
                        (selectedSecurityDetail?.market_data
                          ?.price_change_pct ?? 0) > 0
                          ? "text-success"
                          : (selectedSecurityDetail?.market_data
                                ?.price_change_pct ?? 0) < 0
                            ? "text-destructive"
                            : "text-muted-foreground"
                      }`}
                    >
                      {(selectedSecurityDetail?.market_data?.price_change_pct ??
                        0) > 0
                        ? "+"
                        : ""}
                      {(
                        selectedSecurityDetail?.market_data?.price_change_pct ??
                        0
                      ).toFixed(2)}
                      %
                    </span>
                    <p className="text-sm text-muted-foreground">24h Change</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Price Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Price Chart (Today)</CardTitle>
              </CardHeader>
              <CardContent>
                {(selectedSecurityDetail?.chart_data?.["1d"]?.length ?? 0) >
                0 ? (
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={selectedSecurityDetail?.chart_data?.["1d"]}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="hsl(var(--border))"
                        />
                        <XAxis
                          dataKey="time"
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="price"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-[200px] flex items-center justify-center">
                    <p className="text-muted-foreground">
                      No chart data available
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h High</p>
                <p className="font-semibold text-success">
                  ₦
                  {(
                    selectedSecurityDetail?.market_data?.high_24h ?? 0
                  ).toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h Low</p>
                <p className="font-semibold text-destructive">
                  ₦
                  {(
                    selectedSecurityDetail?.market_data?.low_24h ?? 0
                  ).toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h Volume</p>
                <p className="font-semibold text-foreground">
                  ₦
                  {(
                    (selectedSecurityDetail?.market_data?.volume_24h ?? 0) /
                    1000000000
                  ).toFixed(2)}
                  B
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">24h Trades</p>
                <p className="font-semibold text-foreground">
                  {(
                    selectedSecurityDetail?.market_data?.total_trades_24h ?? 0
                  ).toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Market Cap</p>
                <p className="font-semibold text-foreground">
                  ₦
                  {(
                    (selectedSecurityDetail?.market_data?.market_cap ?? 0) /
                    1000000000
                  ).toFixed(2)}
                  B
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Debt Type</p>
                <p className="font-semibold text-foreground">
                  {selectedSecurityDetail?.security?.debt?.debt_type || "N/A"}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Coupon Type</p>
                <p className="font-semibold text-foreground">
                  {selectedSecurityDetail?.security?.debt?.coupon_type || "N/A"}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Maturity Date</p>
                <p className="font-semibold text-foreground">
                  {new Date(
                    selectedSecurityDetail?.security?.debt?.maturity_date || "",
                  ).toLocaleDateString()}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Credit Score</p>
                <p className="font-semibold text-foreground">
                  {selectedSecurityDetail?.security?.debt?.credit_score ||
                    "N/A"}
                </p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-xs text-muted-foreground">Status</p>
                <StatusBadge
                  variant={
                    selectedSecurityDetail?.security?.status === "approved"
                      ? "success"
                      : selectedSecurityDetail?.security?.status === "draft"
                        ? "warning"
                        : "info"
                  }
                >
                  {selectedSecurityDetail?.security?.status}
                </StatusBadge>
              </div>
            </div>

            {/* Issuer Info */}
            {selectedSecurityDetail?.security?.issuer && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    Issuer Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Company Name
                      </p>
                      <p className="font-semibold">
                        {selectedSecurityDetail?.security?.issuer?.legal_name ||
                          "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Sector</p>
                      <p className="font-semibold">
                        {selectedSecurityDetail?.security?.issuer?.sector ||
                          "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Country</p>
                      <p className="font-semibold">
                        {selectedSecurityDetail?.security?.issuer
                          ?.country_of_incorporation || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Website</p>
                      <p className="font-semibold text-primary">
                        {selectedSecurityDetail?.security?.issuer?.website ||
                          "N/A"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-2">
              {selectedSecurityDetail?.security?.status === "approved" && (
                <button className="flex-1 px-4 py-3 border border-warning text-warning rounded-lg font-medium hover:bg-warning/10 transition-colors">
                  Halt Trading
                </button>
              )}
              <button className="px-4 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-colors">
                View Order Book
              </button>
            </div>
          </div>
        )}
        {selectedSecurity && !selectedSecurityDetail && (
          <div className="p-4">
            <p className="text-muted-foreground">Loading security details...</p>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
