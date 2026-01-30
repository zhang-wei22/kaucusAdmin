/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback } from "react";
import { Switch } from "@/components/ui/switch";
import { type CurrencyType, DUMMY_CURRENCIES } from "./utils";
import { Funnel, PlusCircle, Loader } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { LIST_CURRENCIES } from "@/features/currencies/lib/currencyApi";

const Currencies = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [currencies, setCurrencies] =
    useState<CurrencyType[]>(DUMMY_CURRENCIES);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Memoized fetch function
  const fetchCurrencies = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await LIST_CURRENCIES();
      console.log("🔍 API Response from LIST_CURRENCIES():", data);
      console.log(
        "🔍 Data type:",
        typeof data,
        "Is Array:",
        Array.isArray(data),
      );

      if (data && Array.isArray(data)) {
        // Transform API response to match CurrencyType
        const transformedData = data.map((currency: any) => ({
          id: currency.code,
          name: currency.name,
          code: currency.code,
          type: currency.type || "coin",
          precision: currency.precision?.toString() || "8",
          position: currency.position?.toString() || "0",
          iconUrl: currency.icon_url || "",
          price: parseFloat(currency.price) || 0,
          // Fixed: Handle both 'enabled'/'disabled' and 'active'/'inactive' statuses
          status:
            currency.status === "enabled" ||
            currency.status === "active" ||
            currency.status === true,
        }));
        console.log("✅ Transformed Data:", transformedData);
        setCurrencies(transformedData);
      } else {
        console.warn("❌ Invalid data format received from API", data);
        // Fall back to dummy data if API returns invalid format
        setCurrencies(DUMMY_CURRENCIES);
      }
    } catch (err) {
      console.error("❌ Failed to fetch currencies:", err);
      setError("Failed to load currencies. Showing demo data.");
      // Fallback to dummy data on error
      setCurrencies(DUMMY_CURRENCIES);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch on mount and when refresh query param changes
  useEffect(() => {
    fetchCurrencies();
    // Clear the refresh param from URL
    if (searchParams.has("refresh")) {
      navigate("/exchange/currencies", { replace: true });
    }
  }, [searchParams, fetchCurrencies, navigate]);

  const handleStatusChange = (id: number, checked: boolean) => {
    setCurrencies((prev) =>
      prev.map((currency) =>
        currency.id === id ? { ...currency, status: checked } : currency,
      ),
    );
  };

  // Export refetch function for external use if needed
  useEffect(() => {
    // Make refetch available globally if needed
    (window as any).refetchCurrencies = fetchCurrencies;
  }, [fetchCurrencies]);

  return (
    <div className="w-full p-4 md:p-8 flex flex-col items-start gap-8">
      <div className="flex gap-4 items-center font-medium">
        <h2 className="text-gray-600">Exchange</h2>
        <h2>/</h2>
        <h2>Currencies</h2>
      </div>

      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="font-semibold text-xl">Currencies</h1>
          <div className="flex gap-4 items-center">
            <button
              onClick={() => navigate("/exchange/currencies/create")}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <PlusCircle size={16} /> List Asset
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Funnel size={16} className="mb-1" /> Filter
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
            {error}
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader size={32} className="animate-spin text-blue-600" />
            <span className="ml-3 text-gray-600">Loading currencies...</span>
          </div>
        )}

        {/* Table */}
        {!isLoading && (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white w-full">
            <table className="w-full text-sm min-w-[600px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-gray-600 font-medium">
                  <th className="px-6 py-3 text-left">Code</th>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Price</th>
                  <th className="px-6 py-3 text-right pr-10">Status</th>
                </tr>
              </thead>
              <tbody>
                {currencies.length > 0 ? (
                  currencies.map((currency) => (
                    <tr
                      onClick={() =>
                        navigate(`/exchange/currencies/${currency.id}`)
                      }
                      key={currency.id}
                      className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                    >
                      <td className="px-6 py-3 text-left">{currency.code}</td>
                      <td className="px-6 py-3 text-left">{currency.name}</td>
                      <td className="px-6 py-3 text-left">{currency.type}</td>
                      <td className="px-6 py-3 text-left">{currency.price}</td>
                      <td className="px-6 py-3 text-right pr-10">
                        <div className="flex items-center justify-end">
                          <Switch
                            checked={currency.status}
                            onCheckedChange={(checked) =>
                              handleStatusChange(currency.id, checked)
                            }
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-8 text-center text-gray-500"
                    >
                      No currencies found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Currencies;
