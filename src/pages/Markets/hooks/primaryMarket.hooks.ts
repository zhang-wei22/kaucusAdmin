/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { PRIMARY_MARKET } from "@/features/primaryMarket/lib/PrimarryMarketApi";
import {
  PrimaryMarketResponse,
  SecurityListItem,
} from "@/features/primaryMarket/lib/primaryMarket.types";

// Format number to k, m, b, t notation
export const formatCompactNumber = (value: number): string => {
  if (value >= 1e12) {
    return (value / 1e12).toFixed(2) + "T";
  } else if (value >= 1e9) {
    return (value / 1e9).toFixed(2) + "B";
  } else if (value >= 1e6) {
    return (value / 1e6).toFixed(2) + "M";
  } else if (value >= 1e3) {
    return (value / 1e3).toFixed(2) + "K";
  }
  return value.toFixed(2);
};

// Get label for security type
export const getTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    equity: "Equity",
    bond: "Bond",
    reit: "REIT",
    etf: "ETF",
  };
  return labels[type] || type;
};

// Generate volume data from API response
export const generateVolumeData = (
  marketData: PrimaryMarketResponse | null,
): Array<{
  date: string;
  volume: number;
  name: string;
}> => {
  if (!marketData?.securities) return [];

  return marketData.securities.map((security) => ({
    date: security.created_at.split("T")[0],
    volume: security.volume || 0,
    name: security.symbol,
  }));
};

// Calculate total market cap
export const calculateTotalMarketCap = (
  marketData: PrimaryMarketResponse | null,
): number => {
  return marketData?.securities
    ? marketData.securities.reduce((sum, sec) => sum + sec.market_cap, 0)
    : 0;
};

// Calculate total volume
export const calculateTotalVolume = (
  marketData: PrimaryMarketResponse | null,
): number => {
  return marketData?.securities
    ? marketData.securities.reduce((sum, sec) => sum + sec.volume, 0)
    : 0;
};

// Filter listings by search query
export const filterListings = (
  listings: SecurityListItem[],
  searchQuery: string,
): SecurityListItem[] => {
  return listings.filter(
    (listing) =>
      listing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
  );
};

// Calculate total pages
export const calculateTotalPages = (
  total: number | undefined,
  itemsPerPage: number,
): number => {
  return total ? Math.ceil(total / itemsPerPage) : 0;
};

// Hook to fetch primary market data with pagination only (frontend filtering for now)
export const usePrimaryMarketData = (
  currentPage: number,
  itemsPerPage: number = 20,
) => {
  const [marketData, setMarketData] = useState<PrimaryMarketResponse | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPrimaryMarket = async () => {
      setIsLoading(true);
      try {
        // Build API parameters - pagination only
        const apiParams: any = {
          page: currentPage,
          limit: itemsPerPage,
          total: 0,
          securities: [],
        };

        const data = await PRIMARY_MARKET(apiParams);

        const responseData = Array.isArray(data) ? data[0] : data;
        console.log("Primary Market Data:", responseData);
        setMarketData(responseData);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching primary market:", error);
        setMarketData(null);
        setIsLoading(false);
      }
    };

    fetchPrimaryMarket();
  }, [currentPage, itemsPerPage]);

  return { marketData, isLoading };
};
