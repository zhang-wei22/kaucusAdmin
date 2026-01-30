/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback, useMemo } from "react";
import { Funnel, Download, Loader } from "lucide-react";
import { LIST_WITHDRAWS } from "@/features/withdraws/lib/withdrawsApi";
import type {
  Withdraw,
  ListWithdrawsParams,
} from "@/features/withdraws/lib/withdraws.types";
import { exportToCSV } from "@/components/ExportToCsv";
import { Filter } from "./components/Filter";

const Withdraws = () => {
  const [withdraws, setWithdraws] = useState<Withdraw[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const [filterParams, setFilterParams] = useState<ListWithdrawsParams>({
    page: 1,
    limit: 100,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 100,
  });

  // Get unique currencies from withdraws for filter
  const currencies = useMemo(() => {
    return Array.from(new Set(withdraws.map((w) => w.currency)))
      .filter(Boolean)
      .sort();
  }, [withdraws]);

  const fetchWithdraws = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params = {
        ...filterParams,
        limit: pagination.limit,
        page: pagination.page,
      };

      const data = await LIST_WITHDRAWS(params);

      if (data && Array.isArray(data)) {
        setWithdraws(data);
      } else {
        setError("Failed to load withdraws");
      }
    } catch (err: any) {
      setError(err.message || "Failed to load withdraws");
    } finally {
      setIsLoading(false);
    }
  }, [pagination, filterParams]);

  useEffect(() => {
    fetchWithdraws();
  }, [fetchWithdraws]);

  const getStateColor = (state: string) => {
    switch (state) {
      case "submitted":
        return "bg-blue-50 text-blue-700";
      case "pending":
        return "bg-yellow-50 text-yellow-700";
      case "processing":
        return "bg-purple-50 text-purple-700";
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
    <div className="w-full p-4 md:p-8 flex flex-col gap-8">
      <div className="flex gap-4 items-center font-medium">
        <h2 className="text-gray-600">Wallet & Treasury</h2>
        <h2>/</h2>
        <h2>Withdraws</h2>
      </div>

      <div className="flex justify-between items-center">
        <h1 className="font-semibold text-xl">Withdraws</h1>
        <div className="flex gap-4">
          <button
            onClick={() =>
              exportToCSV(
                withdraws.map((w) => ({
                  id: w.id,
                  tid: w.tid,
                  currency: w.currency,
                  amount: w.amount,
                  fee: w.fee,
                  state: w.state,
                  email: w.email,
                  uid: w.uid,
                  rid: w.rid,
                  txid: w.blockchain_txid,
                  created_at: w.created_at,
                })),
                "withdraws",
              )
            }
            disabled={!withdraws.length}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Download size={16} /> Export
          </button>
          <button
            onClick={() => setShowFilter(true)}
            className="inline-flex items-center gap-2 px-4 py-2 border rounded-lg border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <Funnel size={16} /> Filter
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded text-sm text-red-800">
          {error}
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center py-12">
          <Loader className="animate-spin text-blue-600" size={32} />
          <span className="ml-3 text-gray-600">Loading withdraws...</span>
        </div>
      )}

      {!isLoading && (
        <div className="overflow-x-auto border rounded-lg bg-white">
          <table className="w-full min-w-[1200px] text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left">TID</th>
                <th className="px-6 py-3 text-left">Currency</th>
                <th className="px-6 py-3 text-right">Amount</th>
                <th className="px-6 py-3 text-right">Fee</th>
                <th className="px-6 py-3 text-left">State</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">UID</th>
                <th className="px-6 py-3 text-left">RID</th>
                <th className="px-6 py-3 text-left">TXID</th>
                <th className="px-6 py-3 text-left">Created</th>
              </tr>
            </thead>
            <tbody>
              {withdraws.length ? (
                withdraws.map((w) => (
                  <tr key={w.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-3 font-medium">{w.tid}</td>
                    <td className="px-6 py-3 uppercase">{w.currency}</td>
                    <td className="px-6 py-3 text-right">{w.amount}</td>
                    <td className="px-6 py-3 text-right text-gray-600">
                      {w.fee}
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${getStateColor(
                          w.state,
                        )}`}
                      >
                        {w.state}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-xs">{w.email}</td>
                    <td className="px-6 py-3 text-xs">{w.uid}</td>
                    <td className="px-6 py-3 text-xs">{w.rid}</td>
                    <td className="px-6 py-3 text-xs">
                      {w.blockchain_txid
                        ? `${w.blockchain_txid.slice(0, 12)}...`
                        : "N/A"}
                    </td>
                    <td className="px-6 py-3 text-xs">
                      {new Date(w.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-gray-500">
                    No withdraws found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {!isLoading && withdraws.length > 0 && (
        <div className="flex justify-between mt-6">
          <span className="text-sm text-gray-600">
            Showing {withdraws.length} withdraws
          </span>
          <div className="flex gap-2">
            <button
              disabled={pagination.page === 1}
              onClick={() => setPagination((p) => ({ ...p, page: p.page - 1 }))}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-4 py-2">Page {pagination.page}</span>
            <button
              disabled={withdraws.length < pagination.limit}
              onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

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

export default Withdraws;
