import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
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
  SecurityDetailResponse,
  OrderBook,
  RecentActivity,
  InvestorsResponse,
} from "@/features/secondaryMarket/lib/secondaryMarket.types";
import { getOrderBookBySymbol } from "@/features/secondaryMarket/data/orderBookData";
import {
  SECONDARY_MARKET,
  GET_SECURITY_DETAIL,
} from "@/features/secondaryMarket/lib/SecondaryMarketApi";
import { OrderBookComponent } from "./OrderBook";
import { RecentActivityComponent } from "./RecentActivity";
import { InvestorsComponent } from "./Investors";
import { getDummyRecentActivity } from "@/features/secondaryMarket/data/recentActivityData";
import { getDummyInvestors } from "@/features/secondaryMarket/data/investorsData";
import { generateDummyChartDataByTimeframe } from "@/features/secondaryMarket/data/chartData";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const SecondaryMarketId = () => {
  const { symbol } = useParams<{ symbol: string }>();
  const navigate = useNavigate();
  const [securityDetail, setSecurityDetail] =
    useState<SecurityDetailResponse | null>(null);
  const [orderBook, setOrderBook] = useState<OrderBook | null>(null);
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>(
    [],
  );
  const [investors, setInvestors] = useState<InvestorsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSecurityDetail = async () => {
      if (!symbol) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        // Fetch the secondary market list to find the security ID by symbol
        const marketDataResponse = await SECONDARY_MARKET({
          page: 1,
          limit: 100,
          securities: [],
          summary: undefined,
          total: 0,
        });

        const marketData = Array.isArray(marketDataResponse)
          ? marketDataResponse[0]
          : marketDataResponse;

        if (!marketData) {
          setIsLoading(false);
          return;
        }

        // Find the security with matching symbol
        const targetSecurity = marketData.securities?.find(
          (sec) => sec.security.symbol === symbol,
        );

        if (!targetSecurity) {
          setIsLoading(false);
          return;
        }

        // Fetch the detailed information using the security ID
        const detail = await GET_SECURITY_DETAIL(targetSecurity.security.id);

        if (detail) {
          // Replace chart data with dummy data
          const dummyChartData = generateDummyChartDataByTimeframe(
            detail.market_data.last_price,
          );
          detail.chart_data = {
            "1m": dummyChartData["1m"],
            "5m": dummyChartData["5m"],
            "10m": dummyChartData["10m"],
            "15m": dummyChartData["15m"],
            "30m": dummyChartData["30m"],
            "1h": dummyChartData["1h"],
            "4h": dummyChartData["4h"],
            "1d": dummyChartData["1d"],
            "1w": dummyChartData["1w"],
          };
          setSecurityDetail(detail);
        } else {
          console.error("Could not fetch security details");
        }
      } catch (error) {
        console.error("Error fetching security detail:", error);
      } finally {
        // Load dummy order book data (not from API)
        const book = getOrderBookBySymbol(symbol);
        setOrderBook(book);

        // Load dummy recent activity data
        const activities = getDummyRecentActivity(symbol);
        setRecentActivities(activities);

        // Load dummy investors data
        const investorsData = getDummyInvestors();
        setInvestors(investorsData);

        setIsLoading(false);
      }
    };

    fetchSecurityDetail();
  }, [symbol]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading security details...</p>
        </div>
      </div>
    );
  }

  if (!securityDetail) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card>
          <CardContent className="p-8">
            <p className="text-muted-foreground">Security not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/markets/secondary")}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <ArrowLeft size={20} className="text-muted-foreground" />
        </button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-foreground">
              {securityDetail.security.symbol}
            </h1>
            <StatusBadge
              variant={
                securityDetail.security.status === "approved"
                  ? "success"
                  : securityDetail.security.status === "halted"
                    ? "warning"
                    : "info"
              }
              dot
            >
              {securityDetail.security.status}
            </StatusBadge>
          </div>
          <p className="text-muted-foreground">
            {securityDetail.security.issuer?.legal_name ||
              securityDetail.security.issuer?.brand_name}
          </p>
        </div>
      </div>

      {/* Price Overview */}
      <Card className="bg-gradient-to-br from-primary/5 to-transparent">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Current Price
              </p>
              <p className="text-4xl font-bold text-foreground">
                ₦{securityDetail.market_data.last_price.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <span
                className={`text-2xl font-bold flex items-center gap-2 justify-end ${
                  securityDetail.market_data.price_change_pct > 0
                    ? "text-success"
                    : securityDetail.market_data.price_change_pct < 0
                      ? "text-destructive"
                      : "text-muted-foreground"
                }`}
              >
                {securityDetail.market_data.price_change_pct > 0 ? "+" : ""}
                {securityDetail.market_data.price_change_pct.toFixed(2)}%
                <TrendingUp size={24} />
              </span>
              <p className="text-sm text-muted-foreground">24h Change</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Market Data */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-muted/30">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">24h High</p>
            <p className="text-xl font-bold text-success">
              ₦{securityDetail.market_data.high_24h.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-muted/30">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">24h Low</p>
            <p className="text-xl font-bold text-destructive">
              ₦{securityDetail.market_data.low_24h.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="bg-muted/30">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">24h Volume</p>
            <p className="text-xl font-bold text-foreground">
              ₦{(securityDetail.market_data.volume_24h / 1000000000).toFixed(2)}
              B
            </p>
          </CardContent>
        </Card>
        <Card className="bg-muted/30">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">24h Trades</p>
            <p className="text-xl font-bold text-foreground">
              {securityDetail.market_data.total_trades_24h.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Price Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Price Chart (24h)</CardTitle>
        </CardHeader>
        <CardContent>
          {(securityDetail.chart_data?.["1d"]?.length ?? 0) > 0 ? (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={securityDetail.chart_data?.["1d"]}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                  />
                  <XAxis
                    dataKey="time"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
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
            <div className="h-[300px] flex items-center justify-center">
              <p className="text-muted-foreground">No chart data available</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Order Book */}
      {orderBook && (
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Order Book
          </h2>
          <OrderBookComponent orderBook={orderBook} />
        </div>
      )}

      {/* Security Details */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base ">Security Information</CardTitle>
            </div>
            <Button variant="outline">Info</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                Security Code
              </p>
              <p className="font-semibold text-foreground">
                {securityDetail.security.code}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">
                Security Type
              </p>
              <p className="font-semibold text-foreground">
                {securityDetail.security.security_type}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Market Cap</p>
              <p className="font-semibold text-foreground">
                ₦
                {(securityDetail.market_data.market_cap / 1000000000).toFixed(
                  2,
                )}
                B
              </p>
            </div>
            {securityDetail.security.debt && (
              <>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">
                    Debt Type
                  </p>
                  <p className="font-semibold text-foreground">
                    {securityDetail.security.debt.debt_type}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">
                    Coupon Type
                  </p>
                  <p className="font-semibold text-foreground">
                    {securityDetail.security.debt.coupon_type}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">
                    Maturity Date
                  </p>
                  <p className="font-semibold text-foreground">
                    {new Date(
                      securityDetail.security.debt.maturity_date,
                    ).toLocaleDateString()}
                  </p>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      {recentActivities.length > 0 && (
        <RecentActivityComponent activities={recentActivities} />
      )}

      {/* Investors */}
      {investors && <InvestorsComponent investors={investors} />}
    </div>
  );
};

export default SecondaryMarketId;
