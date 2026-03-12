import { useState, useMemo } from "react";
import {
  usePrimaryMarketData,
  formatCompactNumber,
  getTypeLabel,
  generateVolumeData,
  calculateTotalMarketCap,
  calculateTotalVolume,
  filterListings,
} from "../hooks/primaryMarket.hooks";
import PrimaryMarketTable from "./tables/PrimaryMarketTable";
import PrimaryVolumeChart from "./volumeChart/PrimaryVolumeChart";
import PrimaryMarketStats from "./stats/PrimaryMarketStats";
import PrimaryMarketFilter, {
  type FilterParams,
} from "./filters/PrimaryMarketFilter";

export default function PrimaryMarket() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<
    FilterParams | undefined
  >();

  const itemsPerPage = 20;

  // Fetch data with pagination only - no filtering from backend
  const { marketData, isLoading } = usePrimaryMarketData(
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
        (item) => item.status === activeFilters.status,
      );
    }

    // Apply price range filter
    if (activeFilters?.minPrice !== undefined) {
      filtered = filtered.filter(
        (item) => item.price >= activeFilters.minPrice!,
      );
    }
    if (activeFilters?.maxPrice !== undefined) {
      filtered = filtered.filter(
        (item) => item.price <= activeFilters.maxPrice!,
      );
    }

    // Apply date range filter
    if (activeFilters?.startDate) {
      filtered = filtered.filter(
        (item) =>
          new Date(item.created_at) >= new Date(activeFilters.startDate!),
      );
    }
    if (activeFilters?.endDate) {
      filtered = filtered.filter(
        (item) => new Date(item.created_at) <= new Date(activeFilters.endDate!),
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
  const totalMarketCapRaw = calculateTotalMarketCap(marketData);
  const totalVolumeRaw = calculateTotalVolume(marketData);
  const totalMarketCap = formatCompactNumber(totalMarketCapRaw);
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
      <PrimaryMarketStats
        totalAssets={filteredListings.length}
        totalMarketCap={totalMarketCap}
        totalVolume={totalVolume}
        totalParticipants={marketData?.securities?.length || 0}
      />

      {/* Volume Chart */}
      <PrimaryVolumeChart volumeData={volumeData} isLoading={isLoading} />

      {/* Filters */}
      <PrimaryMarketFilter
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onFilterApply={handleFilterApply}
        isFilterOpen={isFilterOpen}
        onFilterClose={() => setIsFilterOpen(!isFilterOpen)}
      />

      {/* Listings Table */}
      <PrimaryMarketTable
        isLoading={isLoading}
        marketData={marketData}
        filteredListings={paginatedListings}
        currentPage={currentPage}
        totalPages={totalFilteredPages}
        onPageChange={setCurrentPage}
        getTypeLabel={getTypeLabel}
        formatCompactNumber={formatCompactNumber}
      />
    </div>
  );
}
