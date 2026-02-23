import { useState, useEffect } from "react";
import { X } from "lucide-react";
import type { PlatformFeesQueryParams } from "@/features/platformFees/platformFees.types";
import { GET_FILTER_OPTIONS } from "@/features/platformFees/platformFeesApi";
import type { FilterOptions } from "@/features/platformFees/platformFees.types";
import { BouncingDotsLoader } from "@/assets/icons/BouncingDots";

interface FilterState {
  fromDate: string;
  toDate: string;
  entityType: string;
  feeType: string;
  currency: string;
  status: string;
  entityId: string;
}

interface FeesFilterProps {
  onFilterChange: (filters: PlatformFeesQueryParams) => void;
  onClose: () => void;
}

const DEFAULT_ENTITY_TYPES = [
  "broker",
  "dealer",
  "issuing_house",
  "market_maker",
];
const DEFAULT_FEE_TYPES = [
  "trading_fee",
  "listing_fee",
  "settlement_fee",
  "subscription_fee",
  "membership_fee",
  "ipo_fee",
  "connectivity_fee",
  "infrastructure_fee",
  "market_data_fee",
  "regulatory_fee",
  "annual_license_fee",
];
const DEFAULT_STATUSES = [
  "generated",
  "pending",
  "overdue",
  "paid",
  "settled",
  "archived",
];
const DEFAULT_CURRENCIES = ["USD", "EUR", "GBP", "NGN", "XOF"];

export const FeesFilter = ({ onFilterChange, onClose }: FeesFilterProps) => {
  const [filters, setFilters] = useState<FilterState>({
    fromDate: "",
    toDate: "",
    entityType: "",
    feeType: "",
    currency: "",
    status: "",
    entityId: "",
  });

  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    entity_types: DEFAULT_ENTITY_TYPES,
    fee_types: DEFAULT_FEE_TYPES,
    statuses: DEFAULT_STATUSES,
    currencies: DEFAULT_CURRENCIES,
    entity_ids: [],
  });

  const [isLoadingOptions, setIsLoadingOptions] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Fetch filter options on mount
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        setIsLoadingOptions(true);
        setLoadError(null);
        const options = await GET_FILTER_OPTIONS();
        if (options) {
          setFilterOptions(options);
        }
      } catch (error) {
        console.error("Failed to fetch filter options:", error);
        setLoadError("Failed to load filter options");
      } finally {
        setIsLoadingOptions(false);
      }
    };

    fetchOptions();
  }, []);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({
      fromDate: "",
      toDate: "",
      entityType: "",
      feeType: "",
      currency: "",
      status: "",
      entityId: "",
    });
  };

  const handleApply = () => {
    const apiParams: PlatformFeesQueryParams = {
      page: 1,
      limit: 100,
    };

    if (filters.status) apiParams.status = filters.status;
    if (filters.entityType) apiParams.entity_type = filters.entityType;
    if (filters.feeType) apiParams.fee_type = filters.feeType;
    if (filters.currency) apiParams.currency = filters.currency;
    if (filters.entityId) apiParams.entity_id = filters.entityId;
    if (filters.fromDate) apiParams.from_date = filters.fromDate;
    if (filters.toDate) apiParams.to_date = filters.toDate;

    onFilterChange(apiParams);
    onClose();
  };

  const hasActiveFilters = Object.values(filters).some((val) => val !== "");

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-xs md:max-w-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Fee Filters</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Loading State */}
        {isLoadingOptions ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <BouncingDotsLoader
              size={40}
              color="currentColor"
              className="text-blue-600"
            />
            <p className="text-sm text-gray-500">Loading filter options...</p>
          </div>
        ) : (
          <>
            {/* Error State */}
            {loadError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-700">
                {loadError}
              </div>
            )}

            <div className="space-y-4 max-h-[60vh] overflow-y-auto p-2">
              {/* From Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  From Date
                </label>
                <input
                  type="date"
                  value={filters.fromDate}
                  onChange={(e) =>
                    handleFilterChange("fromDate", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* To Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  To Date
                </label>
                <input
                  type="date"
                  value={filters.toDate}
                  onChange={(e) => handleFilterChange("toDate", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Entity Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Entity Type
                </label>
                <select
                  value={filters.entityType}
                  onChange={(e) =>
                    handleFilterChange("entityType", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All entity types</option>
                  {filterOptions.entity_types.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() +
                        type.slice(1).replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </div>

              {/* Fee Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fee Type
                </label>
                <select
                  value={filters.feeType}
                  onChange={(e) =>
                    handleFilterChange("feeType", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All fee types</option>
                  {filterOptions.fee_types.map((type) => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() +
                        type.slice(1).replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </div>

              {/* Currency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency
                </label>
                <select
                  value={filters.currency}
                  onChange={(e) =>
                    handleFilterChange("currency", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All currencies</option>
                  {filterOptions.currencies.map((curr) => (
                    <option key={curr} value={curr}>
                      {curr}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All statuses</option>
                  {filterOptions.statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Entity ID */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Entity ID
                </label>
                <input
                  type="text"
                  placeholder="Enter entity ID"
                  value={filters.entityId}
                  onChange={(e) =>
                    handleFilterChange("entityId", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={handleReset}
                disabled={!hasActiveFilters}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                Reset All
              </button>
              <button
                onClick={handleApply}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition"
              >
                Apply Filters
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
