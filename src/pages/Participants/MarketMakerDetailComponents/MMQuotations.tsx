/**
 * MM Quotations & Spreads Component
 * Displays quote metrics, spread analysis, and quote quality
 * Responsibility: Quotation and spread metrics visualization
 */

import { TrendingDown, TrendingUp, Activity, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  SpreadMetrics,
  QuoteQuality,
  SpreadDetail,
} from "@/features/market-makers/types/market-maker-detail.types";

interface MMQuotationsProps {
  spreads: SpreadMetrics;
  quoteQuality: QuoteQuality;
}

// Component moved outside of render to prevent recreation on each render
const SpreadCard = ({
  label,
  value,
  prefix = "$",
  decimals = 3,
}: {
  label: string;
  value: number;
  prefix?: string;
  decimals?: number;
}) => (
  <div className="p-3 bg-gray-50 rounded-lg">
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p className="text-lg font-bold">
      {prefix}
      {value.toFixed(decimals)}
    </p>
  </div>
);

// Component moved outside of render to prevent recreation on each render
const SpreadDetailRow = ({ detail }: { detail: SpreadDetail }) => (
  <tr className="border-b last:border-0 hover:bg-gray-50">
    <td className="py-3 px-4 font-medium">{detail.ticker}</td>
    <td className="py-3 px-4 text-sm">{detail.security}</td>
    <td className="py-3 px-4 text-success">${detail.bidPrice.toFixed(2)}</td>
    <td className="py-3 px-4 text-destructive">
      ${detail.askPrice.toFixed(2)}
    </td>
    <td className="py-3 px-4 font-medium">${detail.spread.toFixed(4)}</td>
  </tr>
);

export const MMQuotations: React.FC<MMQuotationsProps> = ({
  spreads,
  quoteQuality,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Activity size={20} />
          Quotations & Spreads
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="spreads" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="spreads">Spread Metrics</TabsTrigger>
            <TabsTrigger value="quality">Quote Quality</TabsTrigger>
            <TabsTrigger value="details">Best/Widest Spreads</TabsTrigger>
          </TabsList>

          {/* Spread Metrics Tab */}
          <TabsContent value="spreads" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <SpreadCard
                label="Average Spread"
                value={spreads.averageSpread}
              />
              <SpreadCard label="Median Spread" value={spreads.medianSpread} />
              <SpreadCard label="Min Spread" value={spreads.minSpread} />
              <SpreadCard label="Max Spread" value={spreads.maxSpread} />
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-900 mb-3">
                Spread Distribution
              </p>
              <div className="space-y-2">
                {[
                  { label: "Very Tight (<$0.01)", percent: 35 },
                  { label: "Tight ($0.01-$0.03)", percent: 45 },
                  { label: "Medium ($0.03-$0.10)", percent: 15 },
                  { label: "Wide (>$0.10)", percent: 5 },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className="text-xs text-blue-700 w-32">
                      {item.label}
                    </span>
                    <div className="flex-1 h-6 bg-blue-100 rounded overflow-hidden">
                      <div
                        className="h-full bg-blue-600 flex items-center justify-end pr-2"
                        style={{ width: `${item.percent}%` }}
                      >
                        <span className="text-xs font-bold text-white">
                          {item.percent}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Quote Quality Tab */}
          <TabsContent value="quality" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <Target size={18} className="text-green-600" />
                  <span className="font-medium text-green-900">
                    Quote Percent
                  </span>
                </div>
                <p className="text-3xl font-bold text-green-600">
                  {quoteQuality.quotePercent.toFixed(1)}%
                </p>
                <p className="text-xs text-green-700 mt-1">
                  % of market quotes provided
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={18} className="text-purple-600" />
                  <span className="font-medium text-purple-900">
                    Price Improvement
                  </span>
                </div>
                <p className="text-3xl font-bold text-purple-600">
                  {quoteQuality.priceImprovementPercent.toFixed(1)}%
                </p>
                <p className="text-xs text-purple-700 mt-1">
                  Improvement vs NBBO
                </p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center gap-2 mb-2">
                  <Activity size={18} className="text-orange-600" />
                  <span className="font-medium text-orange-900">
                    Effective Spread
                  </span>
                </div>
                <p className="text-3xl font-bold text-orange-600">
                  ${quoteQuality.effectiveSpread.toFixed(4)}
                </p>
                <p className="text-xs text-orange-700 mt-1">
                  Actual execution spread
                </p>
              </div>

              <div className="p-4 bg-cyan-50 rounded-lg border border-cyan-200">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown size={18} className="text-cyan-600" />
                  <span className="font-medium text-cyan-900">
                    Realized Spread
                  </span>
                </div>
                <p className="text-3xl font-bold text-cyan-600">
                  ${quoteQuality.realizedSpread.toFixed(4)}
                </p>
                <p className="text-xs text-cyan-700 mt-1">
                  After inventory mgmt
                </p>
              </div>
            </div>
          </TabsContent>

          {/* Best/Widest Spreads Tab */}
          <TabsContent value="details" className="space-y-4">
            <div>
              <h4 className="text-sm font-bold mb-3 text-green-600 flex items-center gap-2">
                <TrendingDown size={16} /> Best (Tightest) Spreads
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-4 font-medium">
                        Ticker
                      </th>
                      <th className="text-left py-2 px-4 font-medium">
                        Security
                      </th>
                      <th className="text-left py-2 px-4 font-medium">Bid</th>
                      <th className="text-left py-2 px-4 font-medium">Ask</th>
                      <th className="text-left py-2 px-4 font-medium">
                        Spread
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {spreads.bestSpreads.map((detail) => (
                      <SpreadDetailRow key={detail.ticker} detail={detail} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold mb-3 text-red-600 flex items-center gap-2">
                <TrendingUp size={16} /> Widest Spreads
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-4 font-medium">
                        Ticker
                      </th>
                      <th className="text-left py-2 px-4 font-medium">
                        Security
                      </th>
                      <th className="text-left py-2 px-4 font-medium">Bid</th>
                      <th className="text-left py-2 px-4 font-medium">Ask</th>
                      <th className="text-left py-2 px-4 font-medium">
                        Spread
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {spreads.widestSpreads.map((detail) => (
                      <SpreadDetailRow key={detail.ticker} detail={detail} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
