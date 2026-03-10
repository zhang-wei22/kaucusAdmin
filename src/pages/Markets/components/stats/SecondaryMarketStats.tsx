import { Activity, DollarSign, TrendingUp, ArrowUpDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface SecondaryMarketStatsProps {
  totalTradingPairs: number;
  activeMarkets: number;
  totalVolume: string;
  totalTrades: number;
}

export default function SecondaryMarketStats({
  totalTradingPairs,
  activeMarkets,
  totalVolume,
  totalTrades,
}: SecondaryMarketStatsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="hover-lift">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <ArrowUpDown size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {totalTradingPairs}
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
                {activeMarkets}
              </p>
              <p className="text-sm text-muted-foreground">Active Markets</p>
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
                {totalVolume}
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
                {totalTrades.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">24h Trades</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
