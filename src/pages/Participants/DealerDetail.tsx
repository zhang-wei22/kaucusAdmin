/**
 * Dealer Detail Page
 * Main orchestration component for comprehensive dealer information display
 * Single Responsibility: Page-level state management and component composition
 */

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { DealerHeader } from "./DealerDetailComponents/DealerHeader";
import { DealerInformation } from "./DealerDetailComponents/DealerInformation";
import { PortfolioSection } from "./DealerDetailComponents/PortfolioSection";
import { OffersSection } from "./DealerDetailComponents/OffersSection";
import { OrdersSection } from "./DealerDetailComponents/OrdersSection";
import { PerformanceRiskSection } from "./DealerDetailComponents/PerformanceRiskSection";
import { CommunicationSection } from "./DealerDetailComponents/CommunicationSection";
import { ActivityLogSection } from "./DealerDetailComponents/ActivityLogSection";
import { NotificationsSection } from "./DealerDetailComponents/NotificationsSection";
import { AdvancedAnalyticsSection } from "./DealerDetailComponents/AdvancedAnalyticsSection";
import { ReportsSection } from "./DealerDetailComponents/ReportsSection";
import { IntegrationsSection } from "./DealerDetailComponents/IntegrationsSection";
import { getDealerDetailDummyData } from "@/features/dealers/data/dealer-detail-dummy";
import type { DealerDetail } from "@/features/dealers/types/dealer-detail.types";

export default function DealerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [dealerData, setDealerData] = useState<DealerDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch dealer data on component mount and when ID changes
   * Currently uses dummy data, will be replaced with API call
   */
  useEffect(() => {
    const fetchDealerData = async () => {
      if (!id) {
        setError("No dealer ID provided");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        // TODO: Replace with actual API call
        // const response = await getDealerDetailAPI(id);
        // setDealerData(response);

        // Currently using dummy data for development
        const dummyData = getDealerDetailDummyData(id);
        setDealerData(dummyData);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to fetch dealer data";
        setError(errorMessage);
        console.error("Error fetching dealer data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDealerData();
  }, [id]);

  // Loading state
  if (isLoading) {
    return (
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-gray-600">Loading dealer information...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !dealerData) {
    return (
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        <Link
          to="/participants"
          className="flex items-center gap-2 mb-6 text-sm text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Participants
        </Link>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <div className="w-12 h-12 text-red-600 mx-auto mb-4">⚠️</div>
          <h2 className="text-lg font-semibold text-red-900 mb-2">
            Error Loading Dealer
          </h2>
          <p className="text-red-700">
            {error || "Dealer information not found"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header Component */}
      <DealerHeader
        identification={dealerData.identification}
        kycStatus={dealerData.kycCompliance.kycStatus}
        dealerStatus={dealerData.identification.status}
      />

      {/* Dealer Information Component */}
      <DealerInformation
        identification={dealerData.identification}
        company={dealerData.company}
        kycCompliance={dealerData.kycCompliance}
        financial={dealerData.financial}
      />

      {/* Portfolio Component */}
      <PortfolioSection portfolio={dealerData.portfolio} />

      {/* Offers Component */}
      <OffersSection offers={dealerData.offers} />

      {/* Orders Component */}
      <OrdersSection orders={dealerData.orders} />

      {/* Performance, Risk, Settlement, and Regulatory Components */}
      <PerformanceRiskSection
        performance={dealerData.performance}
        riskExposure={dealerData.riskExposure}
        settlement={dealerData.settlement}
        regulatory={dealerData.regulatory}
      />

      {/* Phase 2 - IMPORTANT: Communication & Activity Log */}
      <CommunicationSection communication={dealerData.communication} />

      <ActivityLogSection activityLog={dealerData.activityLog} />

      {/* Phase 3 - NICE TO HAVE: Notifications, Analytics, Reports, Integrations */}
      {dealerData.notifications && (
        <NotificationsSection notifications={dealerData.notifications} />
      )}

      {dealerData.advancedAnalytics && (
        <AdvancedAnalyticsSection analytics={dealerData.advancedAnalytics} />
      )}

      {dealerData.reports && <ReportsSection reports={dealerData.reports} />}

      {dealerData.integrations && (
        <IntegrationsSection integrations={dealerData.integrations} />
      )}
    </div>
  );
}
