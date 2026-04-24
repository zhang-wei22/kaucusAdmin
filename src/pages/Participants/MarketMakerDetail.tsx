/**
 * Market Maker Detail Page
 * Main orchestration component for comprehensive market maker information display
 * Single Responsibility: Page-level state management and component composition
 */

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  MMHeader,
  MMCoreInformation,
  MMQuotations,
  MMInventory,
  MMTrading,
  MMRegulatory,
  MMOperations,
  MMFinancial,
  MMCompetitive,
  MMCommunication,
  MMActivityLog,
} from "./MarketMakerDetailComponents";
import { getMarketMakerDetailDummyData } from "@/features/market-makers/data/market-maker-detail-dummy";
import type { MarketMakerDetail } from "@/features/market-makers/types/market-maker-detail.types";

export default function MarketMakerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [mmData, setMmData] = useState<MarketMakerDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetch market maker data on component mount and when ID changes
   * Currently uses dummy data, will be replaced with API call
   */

  // console.log("fdfdf");

  useEffect(() => {
    const fetchMMData = async () => {
      if (!id) {
        setError("No market maker ID provided");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        // TODO: Replace with actual API call
        // const response = await getMarketMakerDetailAPI(id);
        // setMmData(response);

        // Currently using dummy data for development
        const dummyData = getMarketMakerDetailDummyData(id);
        setMmData(dummyData);
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Failed to fetch market maker data";
        setError(errorMessage);
        console.error("Error fetching market maker data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMMData();
  }, [id]);

  // Loading state
  if (isLoading) {
    return (
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-gray-600">Loading market maker information...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !mmData) {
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
            Error Loading Market Maker
          </h2>
          <p className="text-red-700">
            {error || "Market maker information not found"}
          </p>
        </div>
      </div>
    );
  }

  // Success state - render all components
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header Component */}
      <MMHeader
        identification={mmData.identification}
        licenseStatus={
          mmData.regulatory.registration.licenses[0]?.status || "approved"
        }
        mmStatus={mmData.identification.status}
      />

      {/* Core Information Component */}
      <MMCoreInformation
        identification={mmData.identification}
        company={mmData.company}
        contact={mmData.contact}
        quotations={mmData.quotations}
      />

      {/* Quotations & Spreads Component */}
      <MMQuotations
        spreads={mmData.spreads}
        quoteQuality={mmData.quoteQuality}
      />

      {/* Inventory & Positions Component */}
      <MMInventory
        inventory={mmData.inventory}
        positions={mmData.positions}
        riskMetrics={mmData.riskMetrics}
      />

      {/* Trading Performance Component */}
      <MMTrading trading={mmData.trading} />

      {/* Regulatory & Compliance Component */}
      <MMRegulatory regulatory={mmData.regulatory} />

      {/* Operations & Infrastructure Component */}
      <MMOperations operations={mmData.operations} />

      {/* Financial Information Component */}
      <MMFinancial financial={mmData.financial} />

      {/* Competitive Position Component */}
      <MMCompetitive competitive={mmData.competitive} />

      {/* Communication & Support Component */}
      <MMCommunication communication={mmData.communication} />

      {/* Activity Log & Audit Trail Component */}
      <MMActivityLog activityLog={mmData.activityLog} />
    </div>
  );
}
