import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { useNavigate } from "react-router-dom";
import {
  SecondaryMarketResponse,
  SecurityWrapper,
} from "@/features/secondaryMarket/lib/secondaryMarket.types";

interface SecondaryMarketTableProps {
  isLoading: boolean;
  marketData: SecondaryMarketResponse | null;
  filteredListings: SecurityWrapper[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  getSecurityTypeLabel: (type: string) => string;
  formatCompactNumber: (value: number) => string;
}

export default function SecondaryMarketTable({
  isLoading,
  marketData,
  filteredListings,
  currentPage,
  totalPages,
  onPageChange,
  getSecurityTypeLabel,
  formatCompactNumber,
}: SecondaryMarketTableProps) {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-muted-foreground">Loading trading pairs...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!marketData?.securities || marketData.securities.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground">No trading pairs available</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Trading Pairs ({filteredListings.length} of {marketData.total})
        </CardTitle>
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
                  Type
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
              </tr>
            </thead>
            <tbody>
              {filteredListings.map((item) => (
                <tr
                  key={item.security.id}
                  className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() =>
                    navigate(`/markets/secondary/${item.security.symbol}`)
                  }
                >
                  <td className="py-4 px-4 font-medium text-foreground">
                    {item.security.symbol}
                  </td>
                  <td className="py-4 px-4 text-foreground">
                    {item.security.issuer?.brand_name ||
                      item.security.issuer?.legal_name ||
                      "N/A"}
                  </td>
                  <td className="py-4 px-4 text-sm">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {getSecurityTypeLabel(item.security.security_type)}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-medium text-foreground">
                    ₦{item.market_data.last_price.toLocaleString()}
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`font-medium ${
                        item.market_data.price_change_pct > 0
                          ? "text-success"
                          : item.market_data.price_change_pct < 0
                            ? "text-destructive"
                            : "text-muted-foreground"
                      }`}
                    >
                      {item.market_data.price_change_pct > 0 ? "+" : ""}
                      {item.market_data.price_change_pct.toFixed(2)}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">
                    ₦{item.market_data.high_24h.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">
                    ₦{item.market_data.low_24h.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">
                    {formatCompactNumber(item.market_data.volume_24h)}
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">
                    {item.market_data.total_trades_24h.toLocaleString()}
                  </td>
                  <td className="py-4 px-4">
                    <StatusBadge
                      variant={
                        item.security.status === "approved"
                          ? "success"
                          : item.security.status === "halted"
                            ? "warning"
                            : item.security.status === "declined"
                              ? "destructive"
                              : "info"
                      }
                      dot
                    >
                      {item.security.status}
                    </StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-border p-4">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages} ({marketData?.total || 0} total)
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? "bg-primary text-primary-foreground"
                    : "border border-input hover:bg-muted"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() =>
                onPageChange(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
