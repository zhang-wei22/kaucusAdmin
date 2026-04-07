import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SecondaryMarketInfo } from "../types";
import { TrendingUp, Eye, BarChart2 } from "lucide-react";

interface SecondaryMarketSectionProps {
  secondaryMarket: SecondaryMarketInfo;
}

export const SecondaryMarketSection: React.FC<SecondaryMarketSectionProps> = ({
  secondaryMarket,
}) => {
  return (
    <Card className="border-l-4 border-l-sky-500">
      <CardHeader className="pb-3">
        <CardTitle>Secondary Market</CardTitle>
        <CardDescription>
          Secondary market participation and activity
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Participation Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Participation Status
            </p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                secondaryMarket.participationStatus === "active"
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
              }`}
            >
              {secondaryMarket.participationStatus.toUpperCase()}
            </span>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Liquidity Preference
            </p>
            <p className="text-lg font-semibold text-foreground capitalize">
              {secondaryMarket.liquidityPreference.replace("_", " ")}
            </p>
          </div>
        </div>

        {/* Watchlist */}
        {secondaryMarket.watchlist.length > 0 && (
          <div className="p-4 rounded-lg bg-sky-50/50 border border-sky-200/30 dark:bg-sky-950/20">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              Watchlist ({secondaryMarket.watchlist.length})
            </h3>
            <div className="space-y-2">
              {secondaryMarket.watchlist.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg bg-white/50 dark:bg-black/20 text-sm"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-medium text-foreground">
                        {item.assetName}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Added: {new Date(item.addedDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">
                        ₦{item.currentPrice.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Target: ₦{item.targetPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bid/Ask History */}
        {secondaryMarket.bidAskHistory.length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <BarChart2 className="w-5 h-5" />
              Bid/Ask History
            </h3>
            <div className="space-y-2">
              {secondaryMarket.bidAskHistory.map((ba) => (
                <div
                  key={ba.id}
                  className="p-3 rounded-lg border border-border text-sm"
                >
                  <p className="font-medium text-foreground mb-2">
                    {ba.assetName}
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Bid</p>
                      <p className="font-semibold text-green-600">
                        ₦{ba.bidPrice.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Ask</p>
                      <p className="font-semibold text-red-600">
                        ₦{ba.askPrice.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Spread</p>
                      <p className="font-semibold">
                        ₦{(ba.askPrice - ba.bidPrice).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Market Positions */}
        {secondaryMarket.secondaryMarketPositions.length > 0 && (
          <div>
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Market Positions
            </h3>
            <div className="space-y-2">
              {secondaryMarket.secondaryMarketPositions.map((pos) => (
                <div
                  key={pos.id}
                  className="p-3 rounded-lg border border-border text-sm"
                >
                  <p className="font-medium text-foreground mb-2">
                    {pos.assetName}
                  </p>
                  <div className="flex gap-3 flex-wrap text-xs">
                    {pos.buyInterest && (
                      <span className="px-2 py-1 rounded bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 font-medium">
                        Buy Interest {pos.quantity && `- ${pos.quantity} units`}
                      </span>
                    )}
                    {pos.sellInterest && (
                      <span className="px-2 py-1 rounded bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 font-medium">
                        Sell Interest{" "}
                        {pos.quantity && `- ${pos.quantity} units`}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
