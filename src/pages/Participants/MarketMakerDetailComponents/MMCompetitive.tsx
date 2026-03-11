/**
 * MM Competitive Position Component
 * Displays market share, benchmarking, and competitive analysis
 * Responsibility: Competitive metrics and benchmarking visualization
 */

import { Trophy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { Competitive } from "@/features/market-makers/types/market-maker-detail.types";

interface MMCompetitiveProps {
  competitive: Competitive;
}

export const MMCompetitive: React.FC<MMCompetitiveProps> = ({
  competitive,
}) => {
  const { position, benchmarking } = competitive;

  const benchmarkData = [
    {
      metric: "Spread",
      "This MM": Math.abs(benchmarking.spreadVsCompetitors),
      Competitors: 0.025,
      advantage: benchmarking.spreadVsCompetitors < 0 ? "Tighter" : "Wider",
    },
    {
      metric: "Volume",
      "This MM": 100,
      Competitors: 100 - benchmarking.volumeVsCompetitors * 10,
      advantage: benchmarking.volumeVsCompetitors > 1 ? "More" : "Less",
    },
    {
      metric: "Execution Quality",
      "This MM": benchmarking.executionQualityVsCompetitors * 20,
      Competitors: 80,
      advantage:
        benchmarking.executionQualityVsCompetitors > 1 ? "Better" : "Worse",
    },
    {
      metric: "Profitability",
      "This MM": benchmarking.profitabilityVsCompetitors * 50,
      Competitors: 50,
      advantage:
        benchmarking.profitabilityVsCompetitors > 1 ? "Higher" : "Lower",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Trophy size={20} />
          Competitive Position
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="position" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="position">Market Position</TabsTrigger>
            <TabsTrigger value="benchmarking">Benchmarking</TabsTrigger>
          </TabsList>

          {/* Position Tab */}
          <TabsContent value="position" className="space-y-4">
            {/* Competitiveness Rank */}
            <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 mb-2">
                    Competitiveness Rank
                  </p>
                  <p className="text-4xl font-bold text-blue-600">
                    #{position.competitivenessRank}
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    Among all market makers
                  </p>
                </div>
                <Trophy className="text-blue-600" size={48} />
              </div>
            </div>

            {/* Market Share */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700 mb-2">Market Share</p>
                <p className="text-3xl font-bold text-green-600">
                  {position.marketShare.toFixed(1)}%
                </p>
              </div>

              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-purple-700 mb-2">Share Growth</p>
                <p
                  className={`text-3xl font-bold ${position.shareGrowth > 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {position.shareGrowth > 0 ? "+" : ""}
                  {position.shareGrowth.toFixed(1)}%
                </p>
              </div>
            </div>

            {/* Advantages & Disadvantages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm font-bold text-green-900 mb-3">
                  Competitive Advantages
                </p>
                <ul className="space-y-2">
                  {position.competitiveAdvantages.map((advantage) => (
                    <li key={advantage} className="flex items-start gap-2">
                      <span className="text-green-600 font-bold flex-shrink-0">
                        ✓
                      </span>
                      <span className="text-sm text-green-800">
                        {advantage}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm font-bold text-red-900 mb-3">
                  Competitive Disadvantages
                </p>
                <ul className="space-y-2">
                  {position.competitiveDisadvantages.map((disadvantage) => (
                    <li key={disadvantage} className="flex items-start gap-2">
                      <span className="text-red-600 font-bold flex-shrink-0">
                        ⚠
                      </span>
                      <span className="text-sm text-red-800">
                        {disadvantage}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>

          {/* Benchmarking Tab */}
          <TabsContent value="benchmarking" className="space-y-4">
            {/* Benchmark Comparison Chart */}
            <div>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={benchmarkData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="metric" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="This MM" fill="#3b82f6" />
                  <Bar dataKey="Competitors" fill="#e5e7eb" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Individual Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-bold text-blue-900">
                    Spread vs Competitors
                  </p>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${benchmarking.spreadVsCompetitors < 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                  >
                    {benchmarking.spreadVsCompetitors < 0 ? "Tighter" : "Wider"}
                  </span>
                </div>
                <p className="text-2xl font-bold text-blue-600">
                  {benchmarking.spreadVsCompetitors < 0 ? "-" : "+"}
                  {Math.abs(benchmarking.spreadVsCompetitors).toFixed(4)}$
                </p>
                <p className="text-xs text-blue-700 mt-1">
                  {benchmarking.spreadVsCompetitors < 0
                    ? "More competitive spreads"
                    : "Wider spreads than average"}
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-bold text-green-900">
                    Volume vs Competitors
                  </p>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${benchmarking.volumeVsCompetitors > 1 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {benchmarking.volumeVsCompetitors > 1 ? "Higher" : "Lower"}
                  </span>
                </div>
                <p className="text-2xl font-bold text-green-600">
                  {benchmarking.volumeVsCompetitors.toFixed(2)}x
                </p>
                <p className="text-xs text-green-700 mt-1">
                  {benchmarking.volumeVsCompetitors > 1
                    ? "Higher trading volume than competitors"
                    : "Lower trading volume than competitors"}
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-bold text-purple-900">
                    Execution Quality vs Competitors
                  </p>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${benchmarking.executionQualityVsCompetitors > 1 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {benchmarking.executionQualityVsCompetitors > 1
                      ? "Better"
                      : "Lower"}
                  </span>
                </div>
                <p className="text-2xl font-bold text-purple-600">
                  {(benchmarking.executionQualityVsCompetitors * 100).toFixed(
                    0,
                  )}
                  %
                </p>
                <p className="text-xs text-purple-700 mt-1">
                  Relative execution quality score
                </p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-bold text-orange-900">
                    Profitability vs Competitors
                  </p>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${benchmarking.profitabilityVsCompetitors > 1 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
                  >
                    {benchmarking.profitabilityVsCompetitors > 1
                      ? "Higher"
                      : "Lower"}
                  </span>
                </div>
                <p className="text-2xl font-bold text-orange-600">
                  {benchmarking.profitabilityVsCompetitors.toFixed(2)}x
                </p>
                <p className="text-xs text-orange-700 mt-1">
                  Relative profitability ratio
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
