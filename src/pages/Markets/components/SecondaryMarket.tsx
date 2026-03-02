/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from "react";
import {
  TrendingUp,
  DollarSign,
  Activity,
  ArrowUpDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  SECONDARY_MARKET,
  GET_SECURITY_DETAIL,
} from "@/features/secondaryMarket/lib/SecondaryMarketApi";
import {
  SecondaryMarketResponse,
  SecurityWrapper,
  SecurityDetailResponse,
} from "@/features/secondaryMarket/lib/secondaryMarket.types";
import { useNavigate } from "react-router-dom";

export default function SecondaryMarket() {
  const navigate = useNavigate()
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
                  {/* <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th> */}
                </tr>
              </thead>
              <tbody>
                {marketData?.securities?.map((security) => (
                  <tr
                    key={security.security.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/markets/secondary/${security.security.symbol}`)}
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
                    {/* <td className="py-4 px-4">
                      <button
                        onClick={() => handleSecurityClick(security)}
                        className="p-2 hover:bg-muted rounded-lg transition-colors"
                      >
                        <Eye size={16} className="text-muted-foreground" />
                      </button>
                    </td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
