/**
 * Custom Reports Generation Section (Phase 3)
 * Displays generated reports, export options, and report history
 * Responsibility: Report management and generation
 */

import {
  FileText,
  Download,
  Calendar,
  RotateCw,
  Plus,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Report } from "@/features/dealers/types/dealer-detail.types";

interface ReportsSectionProps {
  reports?: Report[];
}

export const ReportsSection: React.FC<ReportsSectionProps> = ({
  reports = [],
}) => {
  const generatedReports = reports.filter((r) => r.status === "generated");
  const pendingReports = reports.filter((r) => r.status === "pending");
  const failedReports = reports.filter((r) => r.status === "failed");

  const getReportIcon = (type: string) => {
    switch (type) {
      case "performance":
        return "📊";
      case "risk":
        return "⚠️";
      case "compliance":
        return "✅";
      case "custom":
        return "📋";
      default:
        return "📄";
    }
  };

  const getReportColor = (
    status: string,
  ): "success" | "warning" | "destructive" | "muted" => {
    switch (status) {
      case "generated":
        return "success";
      case "pending":
        return "warning";
      case "failed":
        return "destructive";
      default:
        return "muted";
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) {
      return "0 Bytes";
    }
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Custom Reports Generation
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors">
            <Plus className="w-4 h-4" />
            Generate Report
          </button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {reports.length === 0 ? (
          <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No reports generated yet</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium">
              Create Your First Report
            </button>
          </div>
        ) : (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">
                All {reports.length > 0 && `(${reports.length})`}
              </TabsTrigger>
              <TabsTrigger value="generated">
                Generated{" "}
                {generatedReports.length > 0 && `(${generatedReports.length})`}
              </TabsTrigger>
              <TabsTrigger value="pending">
                Pending{" "}
                {pendingReports.length > 0 && `(${pendingReports.length})`}
              </TabsTrigger>
              <TabsTrigger value="failed">
                Failed {failedReports.length > 0 && `(${failedReports.length})`}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3 mt-4">
              {reports.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No reports</p>
                </div>
              ) : (
                reports.map((report) => (
                  <div
                    key={report.reportId}
                    className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex-shrink-0 text-2xl">
                      {getReportIcon(report.reportType)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {report.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {report.reportPeriod}
                          </p>
                        </div>
                        <StatusBadge variant={getReportColor(report.status)}>
                          {report.status.charAt(0).toUpperCase() +
                            report.status.slice(1)}
                        </StatusBadge>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-gray-600 mt-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(report.generatedDate).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {formatFileSize(report.fileSize)}
                        </span>
                      </div>
                    </div>

                    {report.status === "generated" && report.downloadUrl && (
                      <button className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-medium transition-colors">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    )}

                    {report.status === "pending" && (
                      <div className="flex-shrink-0 flex items-center gap-2 text-orange-600">
                        <Clock className="w-4 h-4 animate-spin" />
                      </div>
                    )}

                    {report.status === "failed" && (
                      <button className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-gray-200 text-gray-600 rounded hover:bg-gray-300 text-sm font-medium transition-colors">
                        <RotateCw className="w-4 h-4" />
                        Retry
                      </button>
                    )}
                  </div>
                ))
              )}
            </TabsContent>

            <TabsContent value="generated" className="space-y-3 mt-4">
              {generatedReports.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                  <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No generated reports</p>
                </div>
              ) : (
                generatedReports.map((report) => (
                  <div
                    key={report.reportId}
                    className="flex gap-4 p-4 bg-green-50 rounded-lg border border-green-200"
                  >
                    <div className="flex-shrink-0 text-2xl">
                      {getReportIcon(report.reportType)}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-gray-900">
                          {report.title}
                        </p>
                        <StatusBadge variant="success">Generated</StatusBadge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">
                        {report.reportPeriod}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(report.generatedDate).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {formatFileSize(report.fileSize)}
                        </span>
                      </div>
                    </div>

                    {report.downloadUrl && (
                      <button className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm font-medium">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    )}
                  </div>
                ))
              )}
            </TabsContent>

            <TabsContent value="pending" className="space-y-3 mt-4">
              {pendingReports.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No pending reports</p>
                </div>
              ) : (
                pendingReports.map((report) => (
                  <div
                    key={report.reportId}
                    className="flex gap-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200"
                  >
                    <div className="flex-shrink-0 text-2xl">
                      {getReportIcon(report.reportType)}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-gray-900">
                          {report.title}
                        </p>
                        <StatusBadge variant="warning">Pending</StatusBadge>
                      </div>
                      <p className="text-xs text-gray-600">
                        Generating report... Started{" "}
                        {new Date(report.generatedDate).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex-shrink-0 flex items-center">
                      <Clock className="w-5 h-5 text-orange-600 animate-spin" />
                    </div>
                  </div>
                ))
              )}
            </TabsContent>

            <TabsContent value="failed" className="space-y-3 mt-4">
              {failedReports.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                  <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No failed reports</p>
                </div>
              ) : (
                failedReports.map((report) => (
                  <div
                    key={report.reportId}
                    className="flex gap-4 p-4 bg-red-50 rounded-lg border border-red-200"
                  >
                    <div className="flex-shrink-0 text-2xl">
                      {getReportIcon(report.reportType)}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-gray-900">
                          {report.title}
                        </p>
                        <StatusBadge variant="destructive">Failed</StatusBadge>
                      </div>
                      <p className="text-xs text-gray-600">
                        Generation failed. Report period: {report.reportPeriod}
                      </p>
                    </div>

                    <button className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm font-medium">
                      <RotateCw className="w-4 h-4" />
                      Retry
                    </button>
                  </div>
                ))
              )}
            </TabsContent>
          </Tabs>
        )}
      </CardContent>
    </Card>
  );
};
