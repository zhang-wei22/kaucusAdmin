/**
 * Market Maker Header Component
 * Displays MM name, status badges, contact info, and quick actions
 * Responsibility: Header UI and identity display
 */

import { ArrowLeft, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import type {
  MMIdentification,
  MMStatus,
  LicenseStatus,
} from "@/features/market-makers/types/market-maker-detail.types";

interface MMHeaderProps {
  identification: MMIdentification;
  licenseStatus: LicenseStatus;
  mmStatus: MMStatus;
}

export const MMHeader: React.FC<MMHeaderProps> = ({
  identification,
  licenseStatus,
  mmStatus,
}) => {
  const getMMStatusColor = (
    status: MMStatus,
  ): "success" | "warning" | "destructive" | "muted" => {
    switch (status) {
      case "active":
        return "success";
      case "suspended":
        return "destructive";
      case "under_review":
        return "warning";
      case "inactive":
        return "muted";
      default:
        return "muted";
    }
  };

  const getLicenseColor = (
    status: LicenseStatus,
  ): "success" | "warning" | "destructive" | "muted" => {
    switch (status) {
      case "approved":
        return "success";
      case "pending":
        return "warning";
      case "expired":
      case "revoked":
        return "destructive";
      default:
        return "muted";
    }
  };

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {/* Breadcrumb */}
            <Link
              to="/participants"
              className="flex items-center gap-2 mb-4 text-sm text-blue-600 hover:text-blue-700"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Participants
            </Link>

            {/* Header Title and Status */}
            <div className="mb-4">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="text-3xl font-bold">
                  {identification.legalName}
                </h1>
                <StatusBadge variant={getMMStatusColor(mmStatus)}>
                  {mmStatus.charAt(0).toUpperCase() + mmStatus.slice(1)}
                </StatusBadge>
                <StatusBadge variant={getLicenseColor(licenseStatus)}>
                  License {licenseStatus.toUpperCase()}
                </StatusBadge>
              </div>
              <p className="text-gray-600">
                {identification.tradingName || "Market Making Division"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                MMID: {identification.mmid} | Code: {identification.mmCode}
              </p>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mt-4">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500">Headquarters</p>
                  <p className="text-sm font-medium">
                    {identification.headquarters.city},{" "}
                    {identification.headquarters.state}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div>
                  <p className="text-xs text-gray-500">Registration</p>
                  <p className="text-sm font-medium capitalize">
                    {identification.registrationType}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div>
                  <p className="text-xs text-gray-500">Markets</p>
                  <p className="text-sm font-medium">
                    {identification.operatingMarkets.length} exchanges
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div>
                  <p className="text-xs text-gray-500">Registration Date</p>
                  <p className="text-sm font-medium">
                    {new Date(
                      identification.registrationDate,
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
