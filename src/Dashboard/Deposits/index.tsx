/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Funnel, Download, Loader } from "lucide-react";
import { LIST_DEPOSITS } from "@/features/deposit/lib/depositApi";
import type {
  Deposit,
  ListDepositsParams,
} from "@/features/deposit/lib/deposit.types";
import { exportToCSV } from "@/components/ExportToCsv";
import { Filter } from "./components/Filter";

const Deposits = () => {
  const navigate = useNavigate();
  const [deposits, setDeposits] = useState<Deposit[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const [filterParams, setFilterParams] = useState<ListDepositsParams>({
    page: 1,
    limit: 100,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 100,
  });

  // Get unique currencies from deposits for filter
  const currencies = useMemo(() => {
    return Array.from(new Set(deposits.map((d) => d.currency)))
      .filter(Boolean)
      .sort();
  }, [deposits]);

  // Fetch deposits from API with filters
  const fetchDeposits = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {
        ...filterParams,
        limit: pagination.limit,
        page: pagination.page,
      };

      const data = await LIST_DEPOSITS(params);

      if (data && Array.isArray(data)) {
        setDeposits(data);
      } else {
        setError("Failed to load deposits");
      }
    } catch (err: any) {
      setError(err.message || "Failed to load deposits");
    } finally {
      setIsLoading(false);
    }
  }, [pagination, filterParams]);

  // Fetch on mount and when pagination changes
  useEffect(() => {
    fetchDeposits();
  }, [fetchDeposits]);

  const getStateColor = (state: string) => {
    switch (state) {
      case "submitted":
        return "bg-blue-50 text-blue-700";
      case "pending":
        return "bg-yellow-50 text-yellow-700";
      case "completed":
        return "bg-green-50 text-green-700";
      case "failed":
        return "bg-red-50 text-red-700";
      case "cancelled":
        return "bg-gray-50 text-gray-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  return (
    <div className="w-full p-4 md:p-8 flex flex-col items-start gap-8">
      <div className="flex gap-4 items-center font-medium">
        <h2 className="text-gray-600">Accountings</h2>
        <h2>/</h2>
        <h2>Deposits</h2>
      </div>

      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="font-semibold text-xl">Deposits</h1>
          <div className="flex gap-4 items-center">
            <button
              onClick={() =>
                exportToCSV(
                  deposits.map((d) => ({
                    id: d.id,
                    tid: d.tid,
                    currency: d.currency,
                    type: d.type,
                    amount: d.amount,
                    fee: d.fee,
                    state: d.state,
                    email: d.email,
                    uid: d.uid,
                    blockchain_key: d.blockchain_key,
                    txid: d.txid,
                    created_at: d.created_at,
                  })),
                  "deposits",
                )
              }
              disabled={!deposits.length}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <Download size={16} /> Export
            </button>
            <button
              onClick={() => setShowFilter(true)}
              className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              <Funnel size={16} /> Filter
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader size={32} className="animate-spin text-blue-600" />
            <span className="ml-3 text-gray-600">Loading deposits...</span>
          </div>
        )}

        {/* Table */}
        {!isLoading && (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white w-full">
            <table className="w-full text-sm min-w-[1200px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-gray-600 font-medium">
                  <th className="px-6 py-3 text-left">TID</th>
                  <th className="px-6 py-3 text-left">Currency</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-right">Amount</th>
                  <th className="px-6 py-3 text-right">Fee</th>
                  <th className="px-6 py-3 text-left">State</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">UID</th>
                  <th className="px-6 py-3 text-left whitespace-nowrap">
                    Blockchain Key
                  </th>
                  <th className="px-6 py-3 text-left whitespace-nowrap">
                    TXID
                  </th>
                  <th className="px-6 py-3 text-left whitespace-nowrap">
                    Created At
                  </th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {deposits.length > 0 ? (
                  deposits.map((deposit) => (
                    <tr
                      key={deposit.id}
                      className="border-b border-gray-200 hover:bg-gray-50"
                    >
                      <td className="px-6 py-3 text-left font-medium">
                        {deposit.tid}
                      </td>
                      <td className="px-6 py-3 text-left uppercase font-medium">
                        {deposit.currency}
                      </td>
                      <td className="px-6 py-3 text-left capitalize">
                        <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-gray-100">
                          {deposit.type}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right font-medium">
                        {deposit.amount}
                      </td>
                      <td className="px-6 py-3 text-right text-gray-600">
                        {deposit.fee}
                      </td>
                      <td className="px-6 py-3 text-left">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStateColor(
                            deposit.state,
                          )}`}
                        >
                          {deposit.state}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-left text-xs">
                        {deposit.email}
                      </td>
                      <td className="px-6 py-3 text-left text-xs">
                        {deposit.uid}
                      </td>
                      <td className="px-6 py-3 text-left text-xs">
                        {deposit.blockchain_key}
                      </td>
                      <td className="px-6 py-3 text-left">
                        {deposit.txid ? (
                          <span
                            className="font-mono text-xs cursor-pointer hover:text-blue-600"
                            title={deposit.txid}
                          >
                            {deposit.txid.substring(0, 12)}...
                          </span>
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </td>
                      <td className="px-6 py-3 text-left text-xs whitespace-nowrap">
                        {new Date(deposit.created_at).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </td>
                      <td className="px-6 py-3 text-left">
                        <button
                          onClick={() =>
                            navigate(
                              `/accountings/deposits/${deposit.id}/details`,
                            )
                          }
                          className="text-blue-600 hover:text-blue-900 font-medium text-xs"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={12}
                      className="px-6 py-8 text-center text-gray-500"
                    >
                      No deposits found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && deposits.length > 0 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {deposits.length} deposits
            </div>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setPagination((prev) => ({
                    ...prev,
                    page: Math.max(1, prev.page - 1),
                  }))
                }
                disabled={pagination.page === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-sm font-medium">
                Page {pagination.page}
              </span>
              <button
                onClick={() =>
                  setPagination((prev) => ({ ...prev, page: prev.page + 1 }))
                }
                disabled={deposits.length < pagination.limit}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Filter Modal */}
      {showFilter && (
        <Filter
          currencies={currencies}
          onFilterChange={(filters) => {
            setFilterParams(filters);
            setPagination({ page: 1, limit: 100 });
            setShowFilter(false);
          }}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  );
};

export default Deposits;
