/**
 * Dealer Header Component
 * Displays dealer name, status badges, and quick actions
 * Responsibility: Header UI and identity display
 */

import { ArrowLeft, MapPin, Mail, Phone, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import type {
  DealerIdentification,
  KycStatus,
  DealerStatus,
} from "@/features/dealers/types/dealer-detail.types";

interface DealerHeaderProps {
  identification: DealerIdentification;
  kycStatus: KycStatus;
  dealerStatus: DealerStatus;
}

export const DealerHeader: React.FC<DealerHeaderProps> = ({
  identification,
  kycStatus,
  dealerStatus,
}) => {
  const getKycColor = (
    status: KycStatus,
  ): "success" | "warning" | "destructive" | "muted" => {
    switch (status) {
      case "complete":
        return "success";
      case "pending":
      case "under_review":
        return "warning";
      case "rejected":
      case "expired":
        return "destructive";
      default:
        return "muted";
    }
  };

  const getDealerStatusColor = (
    status: DealerStatus,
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
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">
                  {identification.legalName}
                </h1>
                <StatusBadge variant={getDealerStatusColor(dealerStatus)}>
                  {dealerStatus.charAt(0).toUpperCase() + dealerStatus.slice(1)}
                </StatusBadge>
                <StatusBadge variant={getKycColor(kycStatus)}>
                  KYC {kycStatus.toUpperCase()}
                </StatusBadge>
              </div>
              <p className="text-gray-600">
                {identification.tradingName || "Trading Division"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Dealer ID: {identification.dealerId} | Code:{" "}
                {identification.dealerCode}
              </p>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mt-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <a
                    href={`mailto:${identification.contactEmail}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {identification.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <a
                    href={`tel:${identification.contactPhone}`}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    {identification.contactPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="text-sm text-gray-700">New York, USA</p>
                </div>
              </div>

              {identification.website && (
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Website</p>
                    <a
                      href={identification.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Visit
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
