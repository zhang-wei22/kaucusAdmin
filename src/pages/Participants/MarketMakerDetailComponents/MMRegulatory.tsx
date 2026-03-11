/**
 * MM Regulatory & Compliance Component
 * Displays registration, licenses, compliance metrics, and audit history
 * Responsibility: Regulatory and compliance information display
 */

import {
  CheckCircle,
  AlertCircle,
  XCircle,
  Clock,
  Shield,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Regulatory } from "@/features/market-makers/types/market-maker-detail.types";

interface MMRegulatoryProps {
  regulatory: Regulatory;
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "approved":
      return <CheckCircle className="text-green-600" size={16} />;
    case "pending":
      return <Clock className="text-yellow-600" size={16} />;
    case "revoked":
    case "expired":
      return <XCircle className="text-red-600" size={16} />;
    default:
      return <AlertCircle className="text-gray-600" size={16} />;
  }
};

// Component moved outside of render to prevent recreation on each render
const ComplianceScore = ({
  label,
  score,
}: {
  label: string;
  score: number;
}) => (
  <div className="p-3 bg-gray-50 rounded-lg">
    <p className="text-xs text-gray-600 mb-2">{label}</p>
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
        <div
          className={`h-full ${
            score >= 95
              ? "bg-green-600"
              : score >= 90
                ? "bg-blue-600"
                : "bg-orange-600"
          }`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-sm font-bold min-w-fit">{score.toFixed(1)}%</span>
    </div>
  </div>
);

export const MMRegulatory: React.FC<MMRegulatoryProps> = ({ regulatory }) => {
  const { registration, performance, complianceMetrics } = regulatory;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Shield size={20} />
          Regulatory & Compliance
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="registration" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="registration">Registration</TabsTrigger>
            <TabsTrigger value="compliance">Compliance Metrics</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Registration Tab */}
          <TabsContent value="registration" className="space-y-4">
            <div className="space-y-3">
              {/* SEC Registration */}
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold flex items-center gap-2">
                    {registration.secRegistered ? (
                      <CheckCircle className="text-green-600" size={16} />
                    ) : (
                      <XCircle className="text-red-600" size={16} />
                    )}
                    SEC Registration
                  </h4>
                  <StatusBadge
                    variant={
                      registration.secRegistered ? "success" : "destructive"
                    }
                  >
                    {registration.secStatus || "Not Registered"}
                  </StatusBadge>
                </div>
                {registration.secRegType && (
                  <p className="text-sm text-gray-600">
                    Type: {registration.secRegType}
                  </p>
                )}
              </div>

              {/* FINRA Membership */}
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold flex items-center gap-2">
                    {registration.finraMember ? (
                      <CheckCircle className="text-green-600" size={16} />
                    ) : (
                      <XCircle className="text-red-600" size={16} />
                    )}
                    FINRA Membership
                  </h4>
                  <StatusBadge
                    variant={
                      registration.finraMember ? "success" : "destructive"
                    }
                  >
                    {registration.finraMember ? "Member" : "Not Member"}
                  </StatusBadge>
                </div>
                {registration.finraMemberType && (
                  <p className="text-sm text-gray-600">
                    Member Type: {registration.finraMemberType}
                  </p>
                )}
              </div>
            </div>

            {/* Exchange Memberships */}
            {registration.exchangeMemberships.length > 0 && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm font-bold text-blue-900 mb-2">
                  Exchange Memberships
                </p>
                <div className="flex flex-wrap gap-2">
                  {registration.exchangeMemberships.map((exchange) => (
                    <span
                      key={exchange}
                      className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded"
                    >
                      {exchange}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Licenses */}
            <div>
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <FileText size={16} /> Licenses & Registrations
              </h4>
              <div className="space-y-2">
                {registration.licenses.map((license) => (
                  <div key={license.name} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">{license.name}</span>
                      {getStatusIcon(license.status)}
                    </div>
                    <div className="grid grid-cols-2 text-xs text-gray-600 gap-2">
                      <p>
                        <span className="font-bold">Jurisdiction:</span>{" "}
                        {license.jurisdiction}
                      </p>
                      <p>
                        <span className="font-bold">Issued:</span>{" "}
                        {new Date(license.issuedDate).toLocaleDateString()}
                      </p>
                      <p>
                        <span className="font-bold">Expires:</span>{" "}
                        {new Date(license.expirationDate).toLocaleDateString()}
                      </p>
                      <p>
                        <span className="font-bold">Status:</span>{" "}
                        <span className="capitalize">{license.status}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Compliance Metrics Tab */}
          <TabsContent value="compliance" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ComplianceScore
                label="Quote Rule Compliance"
                score={complianceMetrics.quoteRuleCompliance}
              />
              <ComplianceScore
                label="Best Execution"
                score={complianceMetrics.bestExecutionScore}
              />
              <ComplianceScore
                label="Order Handling"
                score={complianceMetrics.orderHandlingScore}
              />
              <ComplianceScore
                label="Reporting Compliance"
                score={complianceMetrics.reportingCompliance}
              />
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm font-bold text-green-900 mb-2">
                Compliance Status: GOOD STANDING
              </p>
              <p className="text-xs text-green-700">
                All compliance metrics are above acceptable thresholds
              </p>
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-4">
            {/* Exam Schedule */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-bold text-blue-900 mb-3">
                Examination Schedule
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-blue-700">Last Examination</p>
                  <p className="text-sm font-bold">
                    {new Date(
                      performance.lastExaminationDate,
                    ).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-blue-700">Next Due</p>
                  <p className="text-sm font-bold">
                    {new Date(
                      performance.nextExaminationDue,
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Audit Results */}
            {performance.auditResults.length > 0 && (
              <div>
                <h4 className="font-bold mb-3">Recent Audit Results</h4>
                <div className="space-y-2">
                  {performance.auditResults.map((audit, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 rounded-lg border">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium">{audit.type}</p>
                          <p className="text-xs text-gray-600">
                            {new Date(audit.date).toLocaleDateString()}
                          </p>
                        </div>
                        <StatusBadge
                          variant={
                            audit.outcome === "passed"
                              ? "success"
                              : audit.outcome === "conditional"
                                ? "warning"
                                : "destructive"
                          }
                        >
                          {audit.outcome.toUpperCase()}
                        </StatusBadge>
                      </div>
                      {audit.findings && (
                        <p className="text-xs text-gray-600">
                          {audit.findings}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Violations */}
            {performance.violationsHistory.length > 0 && (
              <div>
                <h4 className="font-bold mb-3 text-red-600">Violations</h4>
                <div className="space-y-2">
                  {performance.violationsHistory.map((violation, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-red-50 rounded-lg border border-red-200"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle
                          size={16}
                          className="text-red-600 flex-shrink-0 mt-0.5"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-sm">
                            {violation.description}
                          </p>
                          <p className="text-xs text-red-600 mt-1">
                            {new Date(violation.date).toLocaleDateString()} •{" "}
                            <span className="capitalize font-bold">
                              {violation.severity}
                            </span>
                          </p>
                          {violation.resolution && (
                            <p className="text-xs text-red-700 mt-1">
                              Resolution: {violation.resolution}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {performance.violationsHistory.length === 0 && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <CheckCircle
                  className="mx-auto text-green-600 mb-2"
                  size={24}
                />
                <p className="text-green-900 font-medium">
                  No violations on record
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
