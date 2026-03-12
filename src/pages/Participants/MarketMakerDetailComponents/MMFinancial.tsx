/**
 * MM Financial Component
 * Displays capital, profitability, and fee structure information
 * Responsibility: Financial metrics and capitalization display
 */

import { DollarSign, TrendingUp, Percent } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Financial } from "@/features/market-makers/types/market-maker-detail.types";

interface MMFinancialProps {
  financial: Financial;
}

// Component moved outside of render to prevent recreation on each render
const CapitalStat = ({
  label,
  value,
  prefix = "$",
  suffix = "M",
  color = "blue",
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  color?: string;
}) => {
  const colorClasses = {
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    green: "bg-green-50 border-green-200 text-green-700",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
    orange: "bg-orange-50 border-orange-200 text-orange-700",
  };

  return (
    <div
      className={`p-3 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]}`}
    >
      <p className="text-xs mb-1">{label}</p>
      <p className="text-lg font-bold">
        {prefix}
        {(value / 1000000).toFixed(0)}
        {suffix}
      </p>
    </div>
  );
};

export const MMFinancial: React.FC<MMFinancialProps> = ({ financial }) => {
  const { capitalization, feeStructure } = financial;

  const totalCapital =
    capitalization.allocatedCapital + capitalization.availableCapital;
  const totalCosts =
    feeStructure.exchangeFees +
    feeStructure.clearingCosts +
    feeStructure.borrowingCosts +
    feeStructure.technologyCosts;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <DollarSign size={20} />
          Financial Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="capitalization" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="capitalization">Capitalization</TabsTrigger>
            <TabsTrigger value="fees">Fee Structure</TabsTrigger>
          </TabsList>

          {/* Capitalization Tab */}
          <TabsContent value="capitalization" className="space-y-4">
            {/* Capital Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CapitalStat
                label="Allocated Capital"
                value={capitalization.allocatedCapital}
                color="blue"
              />
              <CapitalStat
                label="Available Capital"
                value={capitalization.availableCapital}
                color="green"
              />
              <CapitalStat
                label="Borrowing Capacity"
                value={capitalization.borrowingCapacity}
                color="purple"
              />
            </div>

            {/* Total Capital & Leverage */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-blue-700 mb-1">Total Capital</p>
                  <p className="text-3xl font-bold text-blue-600">
                    ${(totalCapital / 1000000).toFixed(0)}M
                  </p>
                </div>
                <div>
                  <p className="text-sm text-blue-700 mb-1">Leverage Ratio</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {capitalization.leverageRatio.toFixed(1)}x
                  </p>
                </div>
              </div>
            </div>

            {/* Capital Allocation Pie */}
            <div className="p-4 bg-gray-50 rounded-lg border">
              <p className="text-sm font-bold mb-3">Capital Allocation</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-medium">Allocated</span>
                    <span className="text-xs font-bold">
                      {(
                        (capitalization.allocatedCapital / totalCapital) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded overflow-hidden">
                    <div
                      className="h-full bg-blue-600"
                      style={{
                        width: `${(capitalization.allocatedCapital / totalCapital) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-medium">Available</span>
                    <span className="text-xs font-bold">
                      {(
                        (capitalization.availableCapital / totalCapital) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded overflow-hidden">
                    <div
                      className="h-full bg-green-600"
                      style={{
                        width: `${(capitalization.availableCapital / totalCapital) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Profitability */}
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 mb-1">Profitability</p>
                  <p className="text-2xl font-bold text-green-600">
                    {capitalization.profitability.toFixed(1)}%
                  </p>
                </div>
                <TrendingUp className="text-green-600" size={32} />
              </div>
            </div>
          </TabsContent>

          {/* Fee Structure Tab */}
          <TabsContent value="fees" className="space-y-4">
            {/* Cost Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-xs text-red-700 mb-2">Exchange Fees</p>
                <p className="text-2xl font-bold text-red-600">
                  ${(feeStructure.exchangeFees / 1000000).toFixed(2)}M
                </p>
              </div>

              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-xs text-orange-700 mb-2">Clearing Costs</p>
                <p className="text-2xl font-bold text-orange-600">
                  ${(feeStructure.clearingCosts / 1000000).toFixed(2)}M
                </p>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs text-yellow-700 mb-2">Borrowing Costs</p>
                <p className="text-2xl font-bold text-yellow-600">
                  ${(feeStructure.borrowingCosts / 1000000).toFixed(2)}M
                </p>
              </div>

              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-xs text-purple-700 mb-2">Technology Costs</p>
                <p className="text-2xl font-bold text-purple-600">
                  ${(feeStructure.technologyCosts / 1000000).toFixed(2)}M
                </p>
              </div>
            </div>

            {/* Total Costs */}
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-red-700 mb-1">
                    Total Operating Costs
                  </p>
                  <p className="text-2xl font-bold text-red-600">
                    ${(totalCosts / 1000000).toFixed(2)}M
                  </p>
                </div>
                <Percent className="text-red-600" size={32} />
              </div>
            </div>

            {/* Cost Distribution */}
            <div className="p-4 bg-gray-50 rounded-lg border">
              <p className="text-sm font-bold mb-3">Cost Distribution</p>
              <div className="space-y-3">
                {[
                  {
                    name: "Exchange Fees",
                    value: feeStructure.exchangeFees,
                    color: "bg-red-600",
                  },
                  {
                    name: "Clearing Costs",
                    value: feeStructure.clearingCosts,
                    color: "bg-orange-600",
                  },
                  {
                    name: "Borrowing Costs",
                    value: feeStructure.borrowingCosts,
                    color: "bg-yellow-600",
                  },
                  {
                    name: "Technology",
                    value: feeStructure.technologyCosts,
                    color: "bg-purple-600",
                  },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="text-xs font-medium w-24">
                      {item.name}
                    </span>
                    <div className="flex-1 h-4 bg-gray-200 rounded overflow-hidden">
                      <div
                        className={item.color}
                        style={{ width: `${(item.value / totalCosts) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold w-12 text-right">
                      {((item.value / totalCosts) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Operating Margin */}
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 mb-1">
                    Operating Margin
                  </p>
                  <p className="text-3xl font-bold text-green-600">
                    {feeStructure.operatingMargin.toFixed(1)}%
                  </p>
                </div>
                <TrendingUp className="text-green-600" size={40} />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
