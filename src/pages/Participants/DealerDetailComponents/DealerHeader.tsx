/**
 * Dealer Header Component
 * Displays dealer name, status badges, and quick actions
 * Responsibility: Header UI and identity display
 */

import { ArrowLeft, MapPin, Mail, Phone, Globe } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ApiClient from "@/exchange/client";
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

interface DealerProfile {
  activation_status?: string;
  company_name?: string;
  dealer_code?: string;
  email?: string;
  location?: string;
  phone?: string;
  trading_name?: string;
  website?: string;
}

const normalizeText = (value?: string): string => {
  if (value === undefined || value === null) return "-";
  const trimmed = value.trim();
  return trimmed === "" ? "-" : trimmed;
};

const mapActivationStatusToDealerStatus = (
  activationStatus?: string,
): DealerStatus => {
  if (!activationStatus) return "inactive";
  switch (activationStatus.toLowerCase()) {
    case "approved":
      return "active";
    case "pending":
    case "under_review":
      return "under_review";
    case "suspended":
      return "suspended";
    case "rejected":
    case "inactive":
      return "inactive";
    default:
      return "inactive";
  }
};

export const DealerHeader: React.FC<DealerHeaderProps> = ({
  identification,
  kycStatus,
  dealerStatus,
}) => {
  const { id } = useParams<{ id?: string }>();
  const [dealerProfile, setDealerProfile] = useState<DealerProfile | null>(null);
  const [isProfileLoading, setIsProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const dealerProfileId = id;

  useEffect(() => {
    const loadProfile = async () => {
      if (!dealerProfileId) {
        setProfileError("No dealer profile ID provided in URL");
        return;
      }

      setIsProfileLoading(true);
      setProfileError(null);

      try {
        const response = await new ApiClient("broker").get(
          `/admin/company/dealers/${dealerProfileId}/profile`,
        );
        if (response?.data?.data) {
          setDealerProfile(response.data.data as DealerProfile);
        } else {
          setProfileError("Dealer profile not found");
        }
      } catch (error) {
        console.error("Failed to load dealer profile", error);
        setProfileError("Failed to load dealer profile");
      } finally {
        setIsProfileLoading(false);
      }
    };

    loadProfile();
  }, [dealerProfileId]);

  const resolvedDealerStatus = dealerProfile
    ? mapActivationStatusToDealerStatus(dealerProfile.activation_status)
    : dealerStatus;

  const displayCompanyName = dealerProfile
    ? normalizeText(dealerProfile.company_name)
    : normalizeText(identification.legalName);

  const displayTradingName = dealerProfile
    ? normalizeText(dealerProfile.trading_name)
    : normalizeText(identification.tradingName || "Trading Division");

  const displayDealerCode = dealerProfile
    ? normalizeText(dealerProfile.dealer_code)
    : normalizeText(identification.dealerCode);

  const displayEmail = dealerProfile
    ? normalizeText(dealerProfile.email)
    : normalizeText(identification.contactEmail);

  const displayPhone = dealerProfile
    ? normalizeText(dealerProfile.phone)
    : normalizeText(identification.contactPhone);

  const displayLocation = dealerProfile
    ? normalizeText(dealerProfile.location)
    : "-";

  const displayWebsite = dealerProfile
    ? normalizeText(dealerProfile.website)
    : normalizeText(identification.website);

  const displayDealerId = identification.dealerId || dealerProfileId || "-";

  const renderedWebsite =
    displayWebsite !== "-" ? (
      <a
        href={displayWebsite}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-blue-600 hover:underline"
      >
        Visit
      </a>
    ) : (
      <p className="text-sm text-gray-700">-</p>
    );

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
        {isProfileLoading && (
          <p className="mb-2 text-sm text-blue-600">Loading dealer profile...</p>
        )}
        {profileError && (
          <p className="mb-2 text-sm text-red-600">{profileError}</p>
        )}
        <div className="flex items-start justify-between">
          <div className="flex-1">
          
            {/* Header Title and Status */}
            <div className="mb-4">
              <div className="flex justify-between items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{displayCompanyName}</h1>
                <StatusBadge variant={getDealerStatusColor(resolvedDealerStatus)}>
                  {resolvedDealerStatus.charAt(0).toUpperCase() +
                    resolvedDealerStatus.slice(1)}
                </StatusBadge>
                
              </div>
              <p className="text-gray-600">{displayTradingName}</p>
              
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mt-4">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  {displayEmail === "-" ? (
                    <p className="text-sm text-gray-700">-</p>
                  ) : (
                    <a
                      href={`mailto:${displayEmail}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {displayEmail}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  {displayPhone === "-" ? (
                    <p className="text-sm text-gray-700">-</p>
                  ) : (
                    <a
                      href={`tel:${displayPhone}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {displayPhone}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="text-sm text-gray-700">{displayLocation}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500">Website</p>
                  {renderedWebsite}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
