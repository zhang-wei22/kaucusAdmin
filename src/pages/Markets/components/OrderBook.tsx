import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderBook } from "@/features/secondaryMarket/lib/secondaryMarket.types";
import { TrendingUp, TrendingDown } from "lucide-react";

interface OrderBookProps {
  orderBook: OrderBook;
  sourceType?: "secondary-market" | "private-market" | "primary-market";
}

export const OrderBookComponent: React.FC<OrderBookProps> = ({
  orderBook,
  sourceType = "secondary-market",
}) => {
  // Calculate total volume at bid and ask
  const bidVolume = useMemo(
    () => orderBook.bids.reduce((total, level) => total + level.quantity, 0),
    [orderBook.bids],
  );

  const askVolume = useMemo(
    () => orderBook.asks.reduce((total, level) => total + level.quantity, 0),
    [orderBook.asks],
  );

  const maxVolume = Math.max(bidVolume, askVolume);

  // Format currency
  const formatCurrency = (value: number) => {
    if (value >= 1000000000) {
      return `₦${(value / 1000000000).toFixed(2)}B`;
    }
    if (value >= 1000000) {
      return `₦${(value / 1000000).toFixed(2)}M`;
    }
    return `₦${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="space-y-4">
      {/* Header with spread info */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-destructive/5 to-transparent">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Best Ask</p>
            <p className="text-2xl font-bold text-destructive">
              ₦
              {orderBook.asks[0]?.price.toLocaleString("en-US", {
                maximumFractionDigits: 2,
              }) || "N/A"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {orderBook.asks[0]?.quantity.toLocaleString() || 0} units
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Spread</p>
            <div className="flex items-center gap-2">
              <p className="text-2xl font-bold text-primary">
                ₦{orderBook.spread.toFixed(2)}
              </p>
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                {orderBook.spreadPercentage.toFixed(3)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-success/5 to-transparent">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-1">Best Bid</p>
            <p className="text-2xl font-bold text-success">
              ₦
              {orderBook.bids[0]?.price.toLocaleString("en-US", {
                maximumFractionDigits: 2,
              }) || "N/A"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {orderBook.bids[0]?.quantity.toLocaleString() || 0} units
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Order Book Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Order Book Depth</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">
            Last updated: {new Date(orderBook.timestamp).toLocaleTimeString()}
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-px bg-border">
            {/* Asks (Sell orders) */}
            <div className="bg-card">
              <div className="px-4 py-3 border-b border-border bg-muted/30 sticky top-0 z-10">
                <h3 className="text-sm font-semibold text-destructive flex items-center gap-2">
                  <TrendingDown size={16} />
                  Sell Orders (Asks)
                </h3>
              </div>
              <div className="divide-y divide-border">
                {orderBook.asks.map((level, idx) => {
                  const volumePercent = (level.quantity / maxVolume) * 100;
                  return (
                    <div key={idx} className="relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-destructive/5"
                        style={{ width: `${volumePercent}%` }}
                      />
                      <div className="px-4 py-3 relative z-10 grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-destructive font-semibold">
                            ₦
                            {level.price.toLocaleString("en-US", {
                              maximumFractionDigits: 2,
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-muted-foreground">
                            {level.quantity.toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-muted-foreground text-xs">
                            {level.orders} order{level.orders !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bids (Buy orders) */}
            <div className="bg-card">
              <div className="px-4 py-3 border-b border-border bg-muted/30 sticky top-0 z-10">
                <h3 className="text-sm font-semibold text-success flex items-center gap-2">
                  <TrendingUp size={16} />
                  Buy Orders (Bids)
                </h3>
              </div>
              <div className="divide-y divide-border">
                {orderBook.bids.map((level, idx) => {
                  const volumePercent = (level.quantity / maxVolume) * 100;
                  return (
                    <div key={idx} className="relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 right-0 bg-success/5"
                        style={{ width: `${volumePercent}%` }}
                      />
                      <div className="px-4 py-3 relative z-10 grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <p className="text-success font-semibold">
                            ₦
                            {level.price.toLocaleString("en-US", {
                              maximumFractionDigits: 2,
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-muted-foreground">
                            {level.quantity.toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-muted-foreground text-xs">
                            {level.orders} order{level.orders !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Volume Summary */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-muted/30">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">
              Total Sell Volume
            </p>
            <div>
              <p className="text-xl font-bold text-destructive">
                {askVolume.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {askVolume === 0 || !orderBook.asks[0]?.price
                  ? "₦0"
                  : formatCurrency(askVolume * orderBook.asks[0].price)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-muted/30">
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground mb-2">
              Total Buy Volume
            </p>
            <div>
              <p className="text-xl font-bold text-success">
                {bidVolume.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {bidVolume === 0 || !orderBook.bids[0]?.price
                  ? "₦0"
                  : formatCurrency(bidVolume * orderBook.bids[0].price)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
