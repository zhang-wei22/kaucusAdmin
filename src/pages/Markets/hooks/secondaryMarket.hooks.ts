/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { SECONDARY_MARKET } from "@/features/secondaryMarket/lib/SecondaryMarketApi";
import {
  SecondaryMarketResponse,
  SecurityWrapper,
} from "@/features/secondaryMarket/lib/secondaryMarket.types";

// Format number to k, m, b, t notation with ₦ symbol
export const formatCompactNumber = (value: number): string => {
  if (value >= 1e12) {
    return "₦" + (value / 1e12).toFixed(2) + "T";
  } else if (value >= 1e9) {
    return "₦" + (value / 1e9).toFixed(2) + "B";
  } else if (value >= 1e6) {
    return "₦" + (value / 1e6).toFixed(2) + "M";
  } else if (value >= 1e3) {
    return "₦" + (value / 1e3).toFixed(2) + "K";
  }
  return "₦" + value.toFixed(2);
};

// Get label for security type
export const getSecurityTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    equity: "Equity",
    debt: "Debt",
    bond: "Bond",
    reit: "REIT",
    etf: "ETF",
  };
  return labels[type] || type;
};

// Generate volume data from API response for chart
export const generateVolumeData = (
  marketData: SecondaryMarketResponse | null,
): Array<{
  date: string;
  volume: number;
  symbol: string;
}> => {
  if (!marketData?.securities) return [];

  return marketData.securities.map((item) => ({
    date: item.security.created_at.split("T")[0],
    volume: item.market_data.volume_24h || 0,
    symbol: item.security.symbol,
  }));
};

// Calculate total trading volume from all securities
export const calculateTotalVolume = (
  marketData: SecondaryMarketResponse | null,
): number => {
  return marketData?.securities
    ? marketData.securities.reduce(
        (sum, item) => sum + item.market_data.volume_24h,
        0,
      )
    : 0;
};

// Filter listings by search query
export const filterListings = (
  listings: SecurityWrapper[],
  searchQuery: string,
): SecurityWrapper[] => {
  return listings.filter(
    (item) =>
      (item.security.bond?.name || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      item.security.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.security.issuer?.brand_name || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase()),
  );
};

// Calculate total pages
export const calculateTotalPages = (
  total: number | undefined,
  itemsPerPage: number,
): number => {
  return total ? Math.ceil(total / itemsPerPage) : 0;
};

// Hook to fetch secondary market data with pagination only (frontend filtering for now)
export const useSecondaryMarketData = (
  currentPage: number,
  itemsPerPage: number = 20,
) => {
  const [marketData, setMarketData] = useState<SecondaryMarketResponse | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSecondaryMarket = async () => {
      setIsLoading(true);
      try {
        // Build API parameters - pagination only
        const apiParams: any = {
          page: currentPage,
          limit: itemsPerPage,
          securities: [],
          summary: undefined,
          total: 0,
        };

        const data = await SECONDARY_MARKET(apiParams);

        const responseData = Array.isArray(data) ? data[0] : data;
        console.log("Secondary Market Data:", responseData);
        setMarketData(responseData);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching secondary market:", error);
        setMarketData(null);
        setIsLoading(false);
      }
    };

    fetchSecondaryMarket();
  }, [currentPage, itemsPerPage]);

  return { marketData, isLoading };
};
