import { useState } from "react";
import { X, Search, Filter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface SecondaryMarketFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onFilterApply: (filters: FilterParams) => void;
  isFilterOpen: boolean;
  onFilterClose: () => void;
}

export interface FilterParams {
  search?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  startDate?: string;
  endDate?: string;
}

const STATUS_OPTIONS = [
  { label: "Approved", value: "approved" },
  { label: "Declined", value: "declined" },
  { label: "Submitted", value: "submitted" },
  { label: "Pending", value: "pending" },
];

export default function SecondaryMarketFilter({
  searchQuery,
  onSearchChange,
  onFilterApply,
  isFilterOpen,
  onFilterClose,
}: SecondaryMarketFilterProps) {
  const [filters, setFilters] = useState({
    status: "",
    minPrice: "",
    maxPrice: "",
    startDate: "",
    endDate: "",
  });

  const handleSearchChange = (query: string) => {
    onSearchChange(query);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleReset = () => {
    setFilters({
      status: "",
      minPrice: "",
      maxPrice: "",
      startDate: "",
      endDate: "",
    });
    onSearchChange("");
  };

  const handleApply = () => {
    const filterParams: FilterParams = {};

    if (searchQuery) filterParams.search = searchQuery;
    if (filters.status) filterParams.status = filters.status;
    if (filters.minPrice) filterParams.minPrice = parseFloat(filters.minPrice);
    if (filters.maxPrice) filterParams.maxPrice = parseFloat(filters.maxPrice);
    if (filters.startDate) filterParams.startDate = filters.startDate;
    if (filters.endDate) filterParams.endDate = filters.endDate;

    onFilterApply(filterParams);
    onFilterClose();
  };

  return (
    <>
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            size={18}
          />
          <input
            type="text"
            placeholder="Search by name, symbol or issuer..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
          />
        </div>
        <button
          onClick={onFilterClose}
          className="flex items-center gap-2 px-4 py-2.5 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors"
        >
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Filter Modal */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center">
          <Card className="w-full sm:w-96 sm:max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Advanced Filters</h2>
                <button
                  onClick={onFilterClose}
                  className="p-1 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Status
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                >
                  <option value="">All Status</option>
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Price Range
                </label>
                <div className="flex flex-col gap-2">
                  <input
                    type="number"
                    placeholder="Min Price"
                    value={filters.minPrice}
                    onChange={(e) =>
                      handleFilterChange("minPrice", e.target.value)
                    }
                    className="flex-1 px-3 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  />
                  <input
                    type="number"
                    placeholder="Max Price"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      handleFilterChange("maxPrice", e.target.value)
                    }
                    className="flex-1 px-3 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  />
                </div>
              </div>

              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Date Range
                </label>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-muted-foreground">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={filters.startDate}
                      onChange={(e) =>
                        handleFilterChange("startDate", e.target.value)
                      }
                      className="w-full px-3 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={filters.endDate}
                      onChange={(e) =>
                        handleFilterChange("endDate", e.target.value)
                      }
                      className="w-full px-3 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <button
                  onClick={handleReset}
                  className="flex-1 px-4 py-2 border border-input rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={handleApply}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
