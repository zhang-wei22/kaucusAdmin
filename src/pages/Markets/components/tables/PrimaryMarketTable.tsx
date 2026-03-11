import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { SecurityListItem } from "@/features/primaryMarket/lib/primaryMarket.types";
import { useNavigate } from "react-router-dom";

interface PrimaryMarketTableProps {
  isLoading: boolean;
  marketData: {
    securities: SecurityListItem[];
    total: number;
  } | null;
  filteredListings: SecurityListItem[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  getTypeLabel: (type: string) => string;
  formatCompactNumber: (value: number) => string;
}

export default function PrimaryMarketTable({
  isLoading,
  marketData,
  filteredListings,
  currentPage,
  totalPages,
  onPageChange,
  getTypeLabel,
  formatCompactNumber,
}: PrimaryMarketTableProps) {
  const navigate = useNavigate()
  return (
    <Card>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="flex justify-center items-center py-8">
            <p className="text-muted-foreground">Loading securities...</p>
          </div>
        ) : !marketData?.securities || marketData.securities.length === 0 ? (
          <div className="flex justify-center items-center py-8">
            <p className="text-muted-foreground">No securities found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Asset
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Type
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Price
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      24h Change
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Market Cap
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Volume
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredListings.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/markets/primary/${item.symbol}`)}
                    >
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-medium text-foreground">
                            {item.symbol}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {item.name}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-2 py-1 bg-muted rounded text-xs font-medium">
                          {getTypeLabel(item.security_type)}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-medium text-foreground">
                        ₦{item.price.toFixed(2)}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`font-medium ${
                            item.price_change_24h > 0
                              ? "text-success"
                              : item.price_change_24h < 0
                                ? "text-destructive"
                                : "text-muted-foreground"
                          }`}
                        >
                          {item.price_change_24h > 0 ? "+" : ""}
                          {item.price_change_24h.toFixed(2)}%
                        </span>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">
                        ₦{formatCompactNumber(item.market_cap)}
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">
                        {item.volume.toLocaleString()}
                      </td>
                      <td className="py-4 px-4">
                        <StatusBadge
                          variant={
                            item.status === "approved"
                              ? "success"
                              : item.status === "declined"
                                ? "destructive"
                                : item.status === "submitted"
                                  ? "primary"
                                  : item.status === "pending"
                                    ? "warning"
                                    : "primary"
                          }
                          dot
                        >
                          {item.status}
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
                Page {currentPage} of {totalPages} ({marketData.total} total)
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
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
                  ),
                )}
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
          </>
        )}
      </CardContent>
    </Card>
  );
}
