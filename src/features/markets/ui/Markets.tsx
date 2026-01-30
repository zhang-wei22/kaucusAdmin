import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { LIST_MARKETS } from '../lib/marketApi';
import type { Market } from '../models/market.types';

export default function Markets() {
  const navigate = useNavigate();
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchMarkets();
  }, [currentPage]);

  const fetchMarkets = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await LIST_MARKETS(currentPage, 10);

      // Normalize response shape so we always end up with a Market[]
      const raw: any = response as any;
      const items: Market[] = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.data)
          ? raw.data
          : [];

      setMarkets(items);

      const totalFromResponse =
        typeof raw?.total === "number" ? raw.total : items.length;
      const pages = Math.max(1, Math.ceil(totalFromResponse / 10));
      setTotalPages(pages);
    } catch (err) {
      console.error('Failed to fetch markets:', err);
      setError('Failed to load markets. Please try again.');
      // For demo purposes, set empty state
      setMarkets([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMarket = () => {
    navigate('/market/create');
  };

  const handleEditMarket = (marketId: string) => {
    navigate(`/market/${marketId}/edit`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-3 md:px-6 py-4 border-b border-border">
        <p className="text-sm text-muted-foreground">
          <span className="text-foreground font-medium">Markets</span>
        </p>
      </div>

      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-3 md:px-6 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Markets</h1>
            <p className="text-sm text-muted-foreground mt-2">
              Manage and configure all trading markets
            </p>
          </div>

          <Button
            onClick={handleCreateMarket}
            className="bg-primary text-primary-foreground hover:opacity-90 flex items-center gap-2 w-fit"
          >
            <Plus className="w-4 h-4" />
            Create Market
          </Button>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-3 md:px-6 pb-6">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <div className="bg-white border border-border rounded-lg overflow-hidden">
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-secondary border-b border-border">
                  <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Market ID
                  </th>
                  <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Price precision
                  </th>
                  <th className="hidden md:table-cell px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Amount precision
                  </th>
                  <th className="hidden lg:table-cell px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Total precision
                  </th>
                  <th className="hidden lg:table-cell px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Min Price
                  </th>
                  <th className="hidden lg:table-cell px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Max Price
                  </th>
                  <th className="hidden xl:table-cell px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Min Amount
                  </th>
                  <th className="hidden xl:table-cell px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Created
                  </th>
                  <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={9} className="px-6 py-12 text-center">
                      <div className="flex justify-center items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200"></div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-4">Loading markets...</p>
                    </td>
                  </tr>
                ) : markets.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-6 py-12">
                      <div className="flex flex-col items-center justify-center">
                        <div className="mb-4">
                          <svg
                            className="w-16 h-16 text-muted-foreground opacity-50"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <p className="text-lg font-semibold text-foreground">No Data</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          No markets available yet
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  markets.map((market) => (
                    <tr
                      key={market.id}
                      className="border-b border-border hover:bg-secondary transition-colors cursor-pointer"
                      onClick={() => handleEditMarket(market.id)}
                    >
                      <td className="px-4 md:px-6 py-4 text-sm text-foreground font-medium">
                        {market.marketName}
                      </td>
                      <td className="px-4 md:px-6 py-4 text-sm text-foreground">
                        {market.pricePrecision}
                      </td>
                      <td className="hidden md:table-cell px-4 md:px-6 py-4 text-sm text-foreground">
                        {market.amountPrecision}
                      </td>
                      <td className="hidden lg:table-cell px-4 md:px-6 py-4 text-sm text-foreground">
                        {market.totalPrecision}
                      </td>
                      <td className="hidden lg:table-cell px-4 md:px-6 py-4 text-sm text-foreground">
                        {market.minPrice}
                      </td>
                      <td className="hidden lg:table-cell px-4 md:px-6 py-4 text-sm text-foreground">
                        {market.maxPrice}
                      </td>
                      <td className="hidden xl:table-cell px-4 md:px-6 py-4 text-sm text-foreground">
                        {market.minAmount}
                      </td>
                      <td className="hidden xl:table-cell px-4 md:px-6 py-4 text-sm text-foreground">
                        {new Date(market.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 md:px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            market.status === 'enabled'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {market.status === 'enabled' ? 'Enabled' : 'Disabled'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {markets.length > 0 && (
            <div className="flex items-center justify-between px-4 md:px-6 py-4 border-t border-border bg-secondary">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Previous page"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>

              <span className="text-sm text-foreground font-medium">
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                title="Next page"
                className="p-2 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
