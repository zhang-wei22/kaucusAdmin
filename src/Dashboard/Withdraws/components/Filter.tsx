import { useState } from "react";
import { X } from "lucide-react";
import type { ListWithdrawsParams } from "@/features/withdraws/lib/withdraws.types";

interface FilterState {
  fromDate: string;
  toDate: string;
  email: string;
  currency: string;
  state: string;
  id: string;
  uid: string;
  txid: string;
  tid: string;
  type: string;
  rid: string;
  wallet_type: string;
  confirmations: string;
  blockchain_key: string;
}

interface FilterProps {
  currencies: string[];
  onFilterChange: (filters: ListWithdrawsParams) => void;
  onClose: () => void;
}

const STATES = [
  "submitted",
  "pending",
  "processing",
  "completed",
  "failed",
  "cancelled",
];
const TYPES = ["fiat", "coin"];
const WALLET_TYPES = ["spot", "margin", "futures"];

export const Filter = ({
  currencies,
  onFilterChange,
  onClose,
}: FilterProps) => {
  const [filters, setFilters] = useState<FilterState>({
    fromDate: "",
    toDate: "",
    email: "",
    currency: "",
    state: "",
    id: "",
    uid: "",
    txid: "",
    tid: "",
    type: "",
    rid: "",
    wallet_type: "",
    confirmations: "",
    blockchain_key: "",
  });

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters({
      fromDate: "",
      toDate: "",
      email: "",
      currency: "",
      state: "",
      id: "",
      uid: "",
      txid: "",
      tid: "",
      type: "",
      rid: "",
      wallet_type: "",
      confirmations: "",
      blockchain_key: "",
    });
  };

  const handleApply = () => {
    // Build API parameters from filters
    const apiParams: ListWithdrawsParams = {
      page: 1,
      limit: 100,
    };

    if (filters.state) apiParams.state = filters.state;
    if (filters.blockchain_key)
      apiParams.blockchain_key = filters.blockchain_key;
    if (filters.id) apiParams.id = filters.id;
    if (filters.txid) apiParams.txid = filters.txid;
    if (filters.tid) apiParams.tid = filters.tid;
    if (filters.confirmations) apiParams.confirmations = filters.confirmations;
    if (filters.rid) apiParams.rid = filters.rid;
    if (filters.wallet_type) apiParams.wallet_type = filters.wallet_type;
    if (filters.uid) apiParams.uid = filters.uid;
    if (filters.currency) apiParams.currency = filters.currency;
    if (filters.type) apiParams.type = filters.type;
    if (filters.email) apiParams.email = filters.email;
    if (filters.fromDate || filters.toDate) {
      apiParams.range = "created";
      if (filters.fromDate) apiParams.from = filters.fromDate;
      if (filters.toDate) apiParams.to = filters.toDate;
    }

    onFilterChange(apiParams);
    onClose();
  };

  const hasActiveFilters = Object.values(filters).some((val) => val !== "");

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-xs md:max-w-lg p-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto p-2">
          {/* From Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              From date
            </label>
            <input
              type="date"
              value={filters.fromDate}
              onChange={(e) => handleFilterChange("fromDate", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* To Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              To date
            </label>
            <input
              type="date"
              value={filters.toDate}
              onChange={(e) => handleFilterChange("toDate", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="text"
              placeholder="Enter email"
              value={filters.email}
              onChange={(e) => handleFilterChange("email", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Currency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Currency
            </label>
            <select
              value={filters.currency}
              onChange={(e) => handleFilterChange("currency", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All currencies</option>
              {currencies.map((curr) => (
                <option key={curr} value={curr}>
                  {curr.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* State */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              State
            </label>
            <select
              value={filters.state}
              onChange={(e) => handleFilterChange("state", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All states</option>
              {STATES.map((state) => (
                <option key={state} value={state}>
                  {state.charAt(0).toUpperCase() + state.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ID
            </label>
            <input
              type="text"
              placeholder="Enter ID"
              value={filters.id}
              onChange={(e) => handleFilterChange("id", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* UID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              UID
            </label>
            <input
              type="text"
              placeholder="Enter UID"
              value={filters.uid}
              onChange={(e) => handleFilterChange("uid", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Blockchain TXID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blockchain TXID
            </label>
            <input
              type="text"
              placeholder="Enter Blockchain TXID"
              value={filters.txid}
              onChange={(e) => handleFilterChange("txid", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* TID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              TID
            </label>
            <input
              type="text"
              placeholder="Enter TID"
              value={filters.tid}
              onChange={(e) => handleFilterChange("tid", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* RID (Recipient Address) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              RID
            </label>
            <input
              type="text"
              placeholder="Enter Recipient Address"
              value={filters.rid}
              onChange={(e) => handleFilterChange("rid", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type
            </label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange("type", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All types</option>
              {TYPES.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Wallet Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Wallet Type
            </label>
            <select
              value={filters.wallet_type}
              onChange={(e) =>
                handleFilterChange("wallet_type", e.target.value)
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All wallet types</option>
              {WALLET_TYPES.map((wType) => (
                <option key={wType} value={wType}>
                  {wType.charAt(0).toUpperCase() + wType.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Confirmations */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirmations
            </label>
            <input
              type="text"
              placeholder="Enter confirmations"
              value={filters.confirmations}
              onChange={(e) =>
                handleFilterChange("confirmations", e.target.value)
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Blockchain Key */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blockchain Key
            </label>
            <input
              type="text"
              placeholder="Enter blockchain key"
              value={filters.blockchain_key}
              onChange={(e) =>
                handleFilterChange("blockchain_key", e.target.value)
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
      </div>
    </div>
  );
};
