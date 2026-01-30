import { Link } from "react-router-dom";
import { TrendingUp, Search, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import { mockMarkets } from "@/lib/mock-data";

export default function MarketsPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Markets</span>
        </div>

        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
            <TrendingUp className="text-primary" />
            Markets
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage primary, secondary, and private market infrastructure
          </p>
        </div>
      </div>

      {/* Market Type Tabs */}
      <div className="flex flex-wrap gap-2">
        {["Primary Market", "Secondary Market", "Private Market"].map(
          (market) => (
            <Link
              key={market}
              to={`/markets/${market.toLowerCase().replace(" ", "-").replace(" market", "")}`}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-muted text-muted-foreground hover:bg-muted/80 transition-colors"
            >
              {market}
            </Link>
          ),
        )}
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search markets..."
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Markets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockMarkets.map((market) => (
          <Card key={market.id} className="hover-lift">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{market.name}</CardTitle>
                <StatusBadge variant={getStatusVariant(market.status)} dot>
                  {market.status}
                </StatusBadge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Participants
                    </p>
                    <p className="text-xl font-semibold">
                      {market.participants}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Volume</p>
                    <p className="text-xl font-semibold">
                      {market.tradingVolume}
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Last updated:{" "}
                    {new Date(market.lastUpdated).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
