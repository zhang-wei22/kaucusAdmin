/**
 * MM Inventory & Positions Component
 * Displays current positions, inventory status, and risk metrics
 * Responsibility: Position and inventory management visualization
 */

import { Briefcase, TrendingUp, TrendingDown, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  InventoryStatus,
  Position,
  RiskMetrics,
} from "@/features/market-makers/types/market-maker-detail.types";

interface MMInventoryProps {
  inventory: InventoryStatus;
  positions: Position[];
  riskMetrics: RiskMetrics;
}

// Component moved outside of render to prevent recreation on each render
const InventoryStat = ({
  label,
  value,
  prefix = "",
  suffix = "",
}: {
  label: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
}) => (
  <div className="p-3 bg-gray-50 rounded-lg">
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <p className="text-lg font-bold">
      {prefix}
      {value}
      {suffix}
    </p>
  </div>
);

// Component moved outside of render to prevent recreation on each render
const PositionRow = ({ position }: { position: Position }) => {
  const gainLoss = position.unrealizedPnL;
  const gainLossPercent =
    ((position.currentPrice - position.avgCost) / position.avgCost) * 100;
  const isProfit = gainLoss >= 0;

  return (
    <tr className="border-b last:border-0 hover:bg-gray-50">
      <td className="py-3 px-4 font-medium">{position.ticker}</td>
      <td className="py-3 px-4 text-sm">{position.security}</td>
      <td className="py-3 px-4">{position.quantity.toLocaleString()}</td>
      <td className="py-3 px-4 text-sm">${position.avgCost.toFixed(2)}</td>
      <td className="py-3 px-4 text-sm">${position.currentPrice.toFixed(2)}</td>
      <td className="py-3 px-4 font-medium">
        ${(position.totalValue / 1000000).toFixed(2)}M
      </td>
      <td
        className={`py-3 px-4 font-bold flex items-center gap-1 ${
          isProfit ? "text-green-600" : "text-red-600"
        }`}
      >
        {isProfit ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        {isProfit ? "+" : ""}
        {gainLoss > 0 ? "$" : ""}
        {(gainLoss / 1000).toFixed(0)}K ({gainLossPercent.toFixed(1)}%)
      </td>
      <td className="py-3 px-4">
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            position.status === "active"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {position.status}
        </span>
      </td>
    </tr>
  );
};

export const MMInventory: React.FC<MMInventoryProps> = ({
  inventory,
  positions,
  riskMetrics,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Briefcase size={20} />
          Inventory & Positions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="inventory" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="inventory">Inventory Status</TabsTrigger>
            <TabsTrigger value="positions">
              Positions ({positions.length})
            </TabsTrigger>
            <TabsTrigger value="risk">Risk Metrics</TabsTrigger>
          </TabsList>

          {/* Inventory Status Tab */}
          <TabsContent value="inventory" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <InventoryStat
                label="Total Value"
                value={(inventory.totalValue / 1000000000).toFixed(2)}
                prefix="$"
                suffix="B"
              />
              <InventoryStat
                label="Long Positions"
                value={(inventory.longPositionsValue / 1000000).toFixed(0)}
                prefix="$"
                suffix="M"
              />
              <InventoryStat
                label="Short Positions"
                value={(inventory.shortPositionsValue / 1000000).toFixed(0)}
                prefix="$"
                suffix="M"
              />
              <InventoryStat
                label="Inventory Concentration"
                value={inventory.inventoryConcentration.toFixed(1)}
                suffix="%"
              />
              <InventoryStat
                label="Turnover Rate"
                value={inventory.turnoverRate.toFixed(1)}
                suffix="x"
              />
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold">By Asset Class</h4>
              {inventory.byAssetClass.map((item) => (
                <div key={item.assetClass} className="flex items-center gap-3">
                  <span className="text-sm font-medium w-20">
                    {item.assetClass}
                  </span>
                  <div className="flex-1 h-6 bg-gray-200 rounded overflow-hidden">
                    <div
                      className="h-full bg-blue-600"
                      style={{ width: `${item.percentOfTotal}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-right w-24">
                    ${(item.value / 1000000).toFixed(0)}M (
                    {item.percentOfTotal.toFixed(1)}%)
                  </span>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Positions Tab */}
          <TabsContent value="positions" className="space-y-4">
            {positions.length === 0 ? (
              <div className="text-center py-8">
                <Briefcase className="mx-auto text-gray-400 mb-3" size={32} />
                <p className="text-gray-600">No positions</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <th className="text-left py-3 px-4 font-medium">
                        Ticker
                      </th>
                      <th className="text-left py-3 px-4 font-medium">
                        Security
                      </th>
                      <th className="text-left py-3 px-4 font-medium">Qty</th>
                      <th className="text-left py-3 px-4 font-medium">
                        Avg Cost
                      </th>
                      <th className="text-left py-3 px-4 font-medium">
                        Current
                      </th>
                      <th className="text-left py-3 px-4 font-medium">Value</th>
                      <th className="text-left py-3 px-4 font-medium">
                        Unrealized P&L
                      </th>
                      <th className="text-left py-3 px-4 font-medium">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {positions.map((position) => (
                      <PositionRow key={position.id} position={position} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          {/* Risk Metrics Tab */}
          <TabsContent value="risk" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-xs text-green-700 mb-2">Realized P&L</p>
                <p className="text-2xl font-bold text-green-600">
                  ${(riskMetrics.realizedPnL / 1000000).toFixed(2)}M
                </p>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-700 mb-2">Unrealized P&L</p>
                <p className="text-2xl font-bold text-blue-600">
                  ${(riskMetrics.unrealizedPnL / 1000000).toFixed(2)}M
                </p>
              </div>

              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-xs text-purple-700 mb-2">
                  Avg Holding Period
                </p>
                <p className="text-lg font-bold text-purple-600">
                  {riskMetrics.averageHoldingPeriod}
                </p>
              </div>

              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-xs text-orange-700 mb-2">
                  Inventory Variance
                </p>
                <p className="text-2xl font-bold text-orange-600">
                  {riskMetrics.inventoryVariance.toFixed(1)}
                </p>
              </div>
            </div>

            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle
                  size={20}
                  className="text-red-600 flex-shrink-0 mt-1"
                />
                <div className="flex-1">
                  <p className="font-bold text-red-900 mb-1">
                    Largest Position
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <p>
                      <span className="text-red-700">Ticker:</span>{" "}
                      <span className="font-medium">
                        {riskMetrics.largestPosition.ticker}
                      </span>
                    </p>
                    <p>
                      <span className="text-red-700">Value:</span>{" "}
                      <span className="font-medium">
                        $
                        {(
                          riskMetrics.largestPosition.totalValue / 1000000
                        ).toFixed(2)}
                        M
                      </span>
                    </p>
                    <p>
                      <span className="text-red-700">Quantity:</span>{" "}
                      <span className="font-medium">
                        {riskMetrics.largestPosition.quantity.toLocaleString()}
                      </span>
                    </p>
                    <p>
                      <span className="text-red-700">Held:</span>{" "}
                      <span className="font-medium">
                        {riskMetrics.largestPosition.holdingPeriod}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-600 p-3 bg-gray-50 rounded">
              <span className="font-bold">Position Aging:</span>{" "}
              {riskMetrics.positionAging}
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
