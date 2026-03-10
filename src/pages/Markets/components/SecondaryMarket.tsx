import { useState, useMemo } from "react";
import {
  useSecondaryMarketData,
  formatCompactNumber,
  getSecurityTypeLabel,
  generateVolumeData,
  calculateTotalVolume,
  filterListings,
} from "../hooks/secondaryMarket.hooks";
import SecondaryMarketVolumeChart from "./volumeChart/SecondaryMarketVolumeChart";
import SecondaryMarketTable from "./tables/SecondaryMarketTable";
import SecondaryMarketFilter, {
  type FilterParams,
} from "./filters/SecondaryMarketFilter";
import SecondaryMarketStats from "./stats/SecondaryMarketStats";

export default function SecondaryMarket() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<
    FilterParams | undefined
  >();

  const itemsPerPage = 20;

  // Fetch data with pagination only - no filtering from backend
  const { marketData, isLoading } = useSecondaryMarketData(
    currentPage,
    itemsPerPage,
  );

  // Frontend-based filtering and searching
  const filteredListings = useMemo(() => {
    if (!marketData?.securities) return [];

    let filtered = [...marketData.securities];

    // Apply search filter
    if (searchQuery) {
      filtered = filterListings(filtered, searchQuery);
    }

    // Apply status filter
    if (activeFilters?.status) {
      filtered = filtered.filter(
        (item) => item.security.status === activeFilters.status,
      );
    }

    // Apply price range filter
    if (activeFilters?.minPrice !== undefined) {
      filtered = filtered.filter(
        (item) => item.market_data.last_price >= activeFilters.minPrice!,
      );
    }
    if (activeFilters?.maxPrice !== undefined) {
      filtered = filtered.filter(
        (item) => item.market_data.last_price <= activeFilters.maxPrice!,
      );
    }

    // Apply date range filter
    if (activeFilters?.startDate) {
      filtered = filtered.filter(
        (item) =>
          new Date(item.security.created_at) >=
          new Date(activeFilters.startDate!),
      );
    }
    if (activeFilters?.endDate) {
      filtered = filtered.filter(
        (item) =>
          new Date(item.security.created_at) <=
          new Date(activeFilters.endDate!),
      );
    }

    return filtered;
  }, [marketData, searchQuery, activeFilters]);

  // Calculate pagination based on filtered results
  const totalFilteredPages = Math.ceil(filteredListings.length / itemsPerPage);
  const paginatedListings = filteredListings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Calculate derived data from original data
  const volumeData = generateVolumeData(marketData);
  const totalVolumeRaw = calculateTotalVolume(marketData);
  const totalVolume = formatCompactNumber(totalVolumeRaw);

  const handleFilterApply = (filters: FilterParams) => {
    setCurrentPage(1);
    setActiveFilters(filters);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      {marketData && marketData.summary && (
        <SecondaryMarketStats
          totalTradingPairs={filteredListings.length}
          activeMarkets={marketData.summary.active_markets}
          totalVolume={totalVolume}
          totalTrades={marketData.summary.total_trades_24h}
        />
      )}

      {/* Volume Chart */}
      <SecondaryMarketVolumeChart
        volumeData={volumeData}
        isLoading={isLoading}
      />

      {/* Filters */}
      <SecondaryMarketFilter
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onFilterApply={handleFilterApply}
        isFilterOpen={isFilterOpen}
        onFilterClose={() => setIsFilterOpen(!isFilterOpen)}
      />

      {/* Trading Pairs Table */}
      <SecondaryMarketTable
        isLoading={isLoading}
        marketData={marketData}
        filteredListings={paginatedListings}
        currentPage={currentPage}
        totalPages={totalFilteredPages}
        onPageChange={setCurrentPage}
        getSecurityTypeLabel={getSecurityTypeLabel}
        formatCompactNumber={formatCompactNumber}
      />
    </div>
  );
}
