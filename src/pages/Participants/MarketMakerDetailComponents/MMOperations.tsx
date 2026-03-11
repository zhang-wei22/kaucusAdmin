/**
 * MM Operations Component
 * Displays infrastructure, risk management, and staffing information
 * Responsibility: Operations and infrastructure visualization
 */

import { Cpu, AlertTriangle, Users, Zap, Server } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Operations } from "@/features/market-makers/types/market-maker-detail.types";

interface MMOperationsProps {
  operations: Operations;
}

export const MMOperations: React.FC<MMOperationsProps> = ({ operations }) => {
  const { infrastructure, riskManagement, staffing } = operations;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Cpu size={20} />
          Operations & Infrastructure
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="infrastructure" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
            <TabsTrigger value="risk">Risk Management</TabsTrigger>
            <TabsTrigger value="staffing">Staffing</TabsTrigger>
          </TabsList>

          {/* Infrastructure Tab */}
          <TabsContent value="infrastructure" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-xs text-green-700 mb-1">System Uptime</p>
                <p className="text-2xl font-bold text-green-600">
                  {infrastructure.systemUptime.toFixed(2)}%
                </p>
              </div>

              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-xs text-blue-700 mb-1">Latency</p>
                <p className="text-2xl font-bold text-blue-600">
                  {infrastructure.latencyPerformance}μs
                </p>
              </div>

              <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                <p className="text-xs text-purple-700 mb-1">Order Processing</p>
                <p className="text-2xl font-bold text-purple-600">
                  {infrastructure.orderProcessingSpeed}ms
                </p>
              </div>
            </div>

            {/* Trading Platforms */}
            <div className="p-4 bg-gray-50 rounded-lg border">
              <p className="text-sm font-bold mb-3 flex items-center gap-2">
                <Zap size={16} /> Trading Platforms
              </p>
              <div className="space-y-2">
                {infrastructure.tradingPlatforms.map((platform) => (
                  <div key={platform} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                    <span className="text-sm">{platform}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Connectivity */}
            <div className="p-4 bg-gray-50 rounded-lg border">
              <p className="text-sm font-bold mb-3 flex items-center gap-2">
                <Server size={16} /> Connectivity & Gateways
              </p>
              <div className="space-y-2">
                {infrastructure.connectivity.map((conn) => (
                  <div key={conn} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full" />
                    <span className="text-sm">{conn}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Backup Systems */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-bold text-blue-900 mb-3">
                Disaster Recovery & Backup
              </p>
              <ul className="space-y-2 text-sm text-blue-800">
                {infrastructure.backupSystems.map((backup, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>{backup}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>

          {/* Risk Management Tab */}
          <TabsContent value="risk" className="space-y-4">
            <div className="space-y-3">
              {/* Risk Limits Status */}
              <div className="p-4 bg-gray-50 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold flex items-center gap-2">
                    <AlertTriangle size={16} /> Risk Limits
                  </h4>
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold ${
                      riskManagement.hasRiskLimits
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {riskManagement.hasRiskLimits ? "ENABLED" : "DISABLED"}
                  </span>
                </div>

                {riskManagement.hasRiskLimits && (
                  <div className="grid grid-cols-2 gap-3">
                    {riskManagement.positionLimit && (
                      <div className="p-2 bg-white rounded">
                        <p className="text-xs text-gray-600">Position Limit</p>
                        <p className="text-lg font-bold">
                          ${(riskManagement.positionLimit / 1000000).toFixed(0)}
                          M
                        </p>
                      </div>
                    )}
                    {riskManagement.lossLimit && (
                      <div className="p-2 bg-white rounded">
                        <p className="text-xs text-gray-600">Loss Limit</p>
                        <p className="text-lg font-bold">
                          ${(riskManagement.lossLimit / 1000000).toFixed(0)}M
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Real-time Monitoring */}
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      riskManagement.realTimeMonitoring
                        ? "bg-green-600"
                        : "bg-red-600"
                    }`}
                  />
                  <span className="font-bold text-green-900">
                    Real-time Risk Monitoring
                  </span>
                </div>
                <p className="text-sm text-green-700">
                  {riskManagement.realTimeMonitoring
                    ? "Active - Continuous monitoring dashboard available"
                    : "Disabled"}
                </p>
              </div>

              {/* Stop Loss Automation */}
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      riskManagement.stopLossAutomation
                        ? "bg-orange-600"
                        : "bg-gray-600"
                    }`}
                  />
                  <span className="font-bold text-orange-900">
                    Automated Stop-Loss
                  </span>
                </div>
                <p className="text-sm text-orange-700">
                  {riskManagement.stopLossAutomation
                    ? "Enabled - Automatic position closures on loss limits"
                    : "Disabled"}
                </p>
              </div>
            </div>

            {/* Hedging & Stress Testing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <p className="text-sm font-bold text-purple-900 mb-2">
                  Hedging Capabilities
                </p>
                <ul className="space-y-1">
                  {riskManagement.hedgingCapabilities.map((hedge) => (
                    <li
                      key={hedge}
                      className="text-sm text-purple-700 flex items-start gap-2"
                    >
                      <span className="text-purple-600 font-bold">✓</span>
                      <span>{hedge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-cyan-50 rounded-lg border border-cyan-200">
                <p className="text-sm font-bold text-cyan-900 mb-2">
                  Stress Testing
                </p>
                <p className="text-sm text-cyan-700">
                  {riskManagement.stressTestingCapability
                    ? "✓ Advanced stress testing capabilities available"
                    : "✗ Limited stress testing"}
                </p>
              </div>
            </div>
          </TabsContent>

          {/* Staffing Tab */}
          <TabsContent value="staffing" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-xs text-blue-700 mb-1">Trading Team</p>
                <p className="text-2xl font-bold text-blue-600">
                  {staffing.tradingTeamSize}
                </p>
                <p className="text-xs text-blue-600">Traders</p>
              </div>

              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-xs text-green-700 mb-1">Operations Staff</p>
                <p className="text-2xl font-bold text-green-600">
                  {staffing.operationsStaffSize}
                </p>
                <p className="text-xs text-green-600">Personnel</p>
              </div>

              <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                <p className="text-xs text-purple-700 mb-1">Total Headcount</p>
                <p className="text-2xl font-bold text-purple-600">
                  {staffing.tradingTeamSize + staffing.operationsStaffSize}
                </p>
                <p className="text-xs text-purple-600">Employees</p>
              </div>
            </div>

            {/* Trading Hours */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm font-bold text-blue-900 mb-1">
                Primary Trading Hours
              </p>
              <p className="text-sm text-blue-700">
                {staffing.primaryTradingHours}
              </p>
            </div>

            {/* Geographic Presence */}
            <div className="p-4 bg-gray-50 rounded-lg border">
              <p className="text-sm font-bold mb-3">Geographic Presence</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {staffing.geographicPresence.map((location) => (
                  <div
                    key={location}
                    className="p-2 bg-white rounded border text-center"
                  >
                    <p className="text-sm font-medium">{location}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Personnel */}
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm font-bold text-green-900 mb-3 flex items-center gap-2">
                <Users size={16} /> Key Personnel
              </p>
              <div className="space-y-3">
                {staffing.keyPersonnel.map((person, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white rounded border border-green-100"
                  >
                    <p className="font-bold text-sm">{person.name}</p>
                    <p className="text-xs text-gray-600">{person.title}</p>
                    <p className="text-xs text-green-700 mt-1">
                      {person.experience} years experience
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
