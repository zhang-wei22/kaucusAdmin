/**
 * Performance and Risk Section Component
 * Displays trading performance, risk exposure, and settlement information
 * Responsibility: Performance and risk metrics visualization
 */

import { TrendingUp, AlertTriangle, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type {
  TradingPerformance,
  RiskExposure,
  SettlementPayment,
  Regulatory,
} from "@/features/dealers/types/dealer-detail.types";

interface PerformanceRiskSectionProps {
  performance: TradingPerformance;
  riskExposure: RiskExposure;
  settlement: SettlementPayment;
  regulatory: Regulatory;
}

interface MetricCardProps {
  label: string;
  value: string | number;
  suffix?: string;
  color?: string;
}

// MetricCard component (extracted outside to avoid render-time component creation)
const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  suffix = "",
  color = "text-gray-900",
}) => (
  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
    <p className="text-xs text-gray-600 mb-1">{label}</p>
    <p className={`text-2xl font-bold ${color}`}>
      {value}
      {suffix && <span className="text-sm ml-1">{suffix}</span>}
    </p>
  </div>
);

export const PerformanceRiskSection: React.FC<PerformanceRiskSectionProps> = ({
  performance,
  riskExposure,
  settlement,
  regulatory,
}) => {
  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Performance, Risk & Settlement
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="performance" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="risk">Risk Exposure</TabsTrigger>
            <TabsTrigger value="settlement">Settlement</TabsTrigger>
            <TabsTrigger value="regulatory">Regulatory</TabsTrigger>
          </TabsList>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <MetricCard
                label="Win Rate"
                value={performance.winRate.toFixed(1)}
                suffix="%"
                color="text-green-600"
              />
              <MetricCard
                label="Average Profit"
                value={formatCurrency(performance.averageProfit)}
              />
              <MetricCard
                label="Total Volume"
                value={performance.totalVolume.toLocaleString()}
                suffix="orders"
              />
              <MetricCard
                label="Total Value"
                value={formatCurrency(performance.totalValue)}
              />
              <MetricCard
                label="Largest Win"
                value={formatCurrency(performance.largestWin)}
                color="text-green-600"
              />
              <MetricCard
                label="Largest Loss"
                value={formatCurrency(performance.largestLoss)}
                color="text-red-600"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">
                  Risk-Adjusted Metrics
                </h4>
                <div className="space-y-2 text-sm bg-gray-50 p-4 rounded">
                  <p className="flex justify-between">
                    <span className="text-gray-600">Profit Factor:</span>
                    <span className="font-medium">
                      {performance.profitFactor.toFixed(2)}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Sharpe Ratio:</span>
                    <span className="font-medium">
                      {performance.sharpeRatio.toFixed(2)}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Volatility:</span>
                    <span className="font-medium">
                      {performance.volatility.toFixed(2)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Max Drawdown:</span>
                    <span className="font-medium text-red-600">
                      {performance.maxDrawdown.toFixed(2)}%
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Returns</h4>
                <div className="space-y-2 text-sm bg-gray-50 p-4 rounded">
                  <p className="flex justify-between">
                    <span className="text-gray-600">ROI:</span>
                    <span
                      className={`font-medium ${performance.roi >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {performance.roi >= 0 ? "+" : ""}
                      {performance.roi.toFixed(2)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">YTD Performance:</span>
                    <span
                      className={`font-medium ${performance.ytdPerformance >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {performance.ytdPerformance >= 0 ? "+" : ""}
                      {performance.ytdPerformance.toFixed(2)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">MTD Performance:</span>
                    <span
                      className={`font-medium ${performance.mtdPerformance >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {performance.mtdPerformance >= 0 ? "+" : ""}
                      {performance.mtdPerformance.toFixed(2)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Benchmark Comparison:</span>
                    <span
                      className={`font-medium ${performance.benchmarkComparison >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {performance.benchmarkComparison >= 0 ? "+" : ""}
                      {performance.benchmarkComparison.toFixed(2)}%
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Risk Exposure Tab */}
          <TabsContent value="risk" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div
                className={`p-4 rounded-lg border-2 ${
                  riskExposure.riskLevel === "low"
                    ? "bg-green-50 border-green-200"
                    : riskExposure.riskLevel === "medium"
                      ? "bg-yellow-50 border-yellow-200"
                      : "bg-red-50 border-red-200"
                }`}
              >
                <p className="text-sm text-gray-600 mb-1">Overall Risk Level</p>
                <p
                  className={`text-3xl font-bold ${
                    riskExposure.riskLevel === "low"
                      ? "text-green-900"
                      : riskExposure.riskLevel === "medium"
                        ? "text-yellow-900"
                        : "text-red-900"
                  }`}
                >
                  {riskExposure.riskLevel.toUpperCase()}
                </p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                <p className="text-sm text-gray-600 mb-2">Credit Risk Score</p>
                <p className="text-3xl font-bold text-red-900">
                  {riskExposure.creditRiskScore}
                </p>
                <div className="w-full bg-red-200 rounded h-2 mt-2">
                  <div
                    className="bg-red-600 h-2 rounded"
                    style={{ width: `${riskExposure.creditRiskScore}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Risk Exposures</h4>
                <div className="space-y-2 text-sm bg-gray-50 p-4 rounded">
                  <p className="flex justify-between">
                    <span className="text-gray-600">Counterparty Risk:</span>
                    <span className="font-medium">
                      {riskExposure.counterpartyRisk.toFixed(1)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Market Risk:</span>
                    <span className="font-medium">
                      {riskExposure.marketRisk.toFixed(1)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Liquidity Risk:</span>
                    <span className="font-medium">
                      {riskExposure.liquidityRisk.toFixed(1)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Concentration Risk:</span>
                    <span className="font-medium">
                      {riskExposure.concentrationRisk.toFixed(1)}%
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Geographic Risk:</span>
                    <span className="font-medium">
                      {riskExposure.geographicRisk.toFixed(1)}%
                    </span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Leverage</h4>
                <div className="space-y-2 text-sm bg-gray-50 p-4 rounded">
                  <div>
                    <p className="text-gray-600 mb-1">Current Leverage Ratio</p>
                    <p className="text-2xl font-bold">
                      {riskExposure.currentLeverageRatio.toFixed(2)}x
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Max Leverage Allowed</p>
                    <p className="text-lg font-medium">
                      {riskExposure.maxLeverageAllowed.toFixed(2)}x
                    </p>
                  </div>
                  <div className="w-full bg-gray-300 rounded h-2">
                    <div
                      className="bg-blue-600 h-2 rounded"
                      style={{
                        width: `${(riskExposure.currentLeverageRatio / riskExposure.maxLeverageAllowed) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {Math.round(
                      (riskExposure.currentLeverageRatio /
                        riskExposure.maxLeverageAllowed) *
                        100,
                    )}
                    % of limit
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700">Positions</h4>
                <div className="space-y-2 text-sm bg-gray-50 p-4 rounded">
                  <p className="flex justify-between">
                    <span className="text-gray-600">Open Positions:</span>
                    <span className="font-medium">
                      {riskExposure.openPositions}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Hedge Positions:</span>
                    <span className="font-medium text-green-600">
                      {riskExposure.hedgePositions}
                    </span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-600">Value at Risk (VaR):</span>
                    <span className="font-medium text-red-600">
                      {formatCurrency(riskExposure.valueAtRisk)}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Settlement Tab */}
          <TabsContent value="settlement" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 mb-2">Last Settlement</p>
                <p className="text-lg font-semibold text-blue-900">
                  {new Date(settlement.lastSettlementDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Settlement Frequency:{" "}
                  {settlement.settlementFrequency.toUpperCase()}
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 mb-2">Next Settlement</p>
                <p className="text-lg font-semibold text-green-900">
                  {new Date(settlement.nextSettlementDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Current Month Status: {settlement.currentMonthStatus}%
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-lg border border-yellow-200">
                <p className="text-sm text-gray-600 mb-2">
                  Pending Settlements
                </p>
                <p className="text-2xl font-bold text-yellow-900">
                  {formatCurrency(settlement.pendingSettlements)}
                </p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg border border-red-200">
                <p className="text-sm text-gray-600 mb-2">Failed Settlements</p>
                <p className="text-2xl font-bold text-red-900">
                  {settlement.failedSettlementsCount}
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                <p className="text-sm text-gray-600 mb-2">
                  Avg Settlement Delay
                </p>
                <p className="text-2xl font-bold text-purple-900">
                  {settlement.averageSettlementDelay} days
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-gray-700">
                Settlement Instructions
              </h4>
              <div className="bg-gray-50 p-4 rounded border border-gray-200 text-sm space-y-2">
                <p>
                  <span className="text-gray-600">Account Holder:</span>{" "}
                  {settlement.settlementInstructions.accountHolder}
                </p>
                <p>
                  <span className="text-gray-600">Account #:</span>{" "}
                  {settlement.settlementInstructions.accountNumber}
                </p>
                <p>
                  <span className="text-gray-600">Bank:</span>{" "}
                  {settlement.settlementInstructions.bankName}
                </p>
                <p>
                  <span className="text-gray-600">SWIFT:</span>{" "}
                  {settlement.settlementInstructions.swiftCode}
                </p>
                {settlement.settlementInstructions.iban && (
                  <p>
                    <span className="text-gray-600">IBAN:</span>{" "}
                    {settlement.settlementInstructions.iban}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-gray-700">
                Accepted Payment Methods
              </h4>
              <div className="flex flex-wrap gap-2">
                {settlement.paymentMethodsAccepted.map((method, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Regulatory Tab */}
          <TabsContent value="regulatory" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 mb-1">Watchlist Status</p>
                <p
                  className={`text-lg font-bold ${regulatory.watchlistStatus === "none" ? "text-green-900" : "text-red-900"}`}
                >
                  {regulatory.watchlistStatus === "none"
                    ? "CLEAR"
                    : regulatory.watchlistStatus.toUpperCase()}
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 mb-1">
                  Investigation Status
                </p>
                <p
                  className={`text-lg font-bold ${regulatory.investigationStatus === "none" ? "text-blue-900" : "text-orange-900"}`}
                >
                  {regulatory.investigationStatus === "none"
                    ? "NONE"
                    : regulatory.investigationStatus.toUpperCase()}
                </p>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <p className="text-sm text-gray-600 mb-1">Total Violations</p>
                <p className="text-2xl font-bold text-orange-900">
                  {regulatory.violations.length}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Regulatory Approvals
                </h4>
                <div className="space-y-2">
                  {regulatory.approvals.map((approval, idx) => (
                    <div
                      key={idx}
                      className="text-sm bg-gray-50 p-3 rounded border border-gray-200"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-medium">{approval.jurisdiction}</p>
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            approval.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {approval.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">
                        ID: {approval.approvalId}
                      </p>
                      <p className="text-xs text-gray-600">
                        Approved:{" "}
                        {new Date(approval.approvalDate).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Active Licenses
                </h4>
                <div className="space-y-2">
                  {regulatory.licenses.map((license, idx) => (
                    <div
                      key={idx}
                      className="text-sm bg-gray-50 p-3 rounded border border-gray-200"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-medium">{license.type}</p>
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            license.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {license.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">
                        {license.jurisdiction}
                      </p>
                      <p className="text-xs text-gray-600">
                        License #: {license.licenseNumber}
                      </p>
                      <p className="text-xs text-gray-600">
                        Expires:{" "}
                        {new Date(license.expirationDate).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {regulatory.violations.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-700 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  Violations
                </h4>
                <div className="space-y-2">
                  {regulatory.violations.map((violation, idx) => (
                    <div
                      key={idx}
                      className="text-sm bg-red-50 p-3 rounded border border-red-200"
                    >
                      <p className="font-medium text-red-900">
                        {violation.violationType}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Date:{" "}
                        {new Date(violation.violationDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-600">
                        Severity: {violation.severity.toUpperCase()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
