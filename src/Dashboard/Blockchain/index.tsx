import { Inbox, Plus, Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { LIST_BLOCKCHAINS } from "@/features/blockchains/lib/blockchainApi";
import type { Blockchain } from "@/features/blockchains/lib/blockchain.types";

const BlockchainComponent = () => {
  const navigate = useNavigate();
  const [blockchains, setBlockchains] = useState<Blockchain[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch blockchains from API on component mount
  useEffect(() => {
    const fetchBlockchains = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await LIST_BLOCKCHAINS({
          limit: 100,
          page: 1,
          ordering: "desc",
          order_by: "id",
        });
        console.log("🔍 Blockchains fetched:", data);
        setBlockchains(data);
      } catch (err) {
        console.error("❌ Failed to fetch blockchains:", err);
        setError("Failed to load blockchains");
        setBlockchains([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlockchains();
  }, []);

  return (
    <div className="flex flex-col p-4 md:p-8 gap-8 items-start w-full">
      <div className="flex gap-4 items-center font-medium">
        <h2 className="text-gray-600">Settings</h2>
        <h2>/</h2>
        <h2>Blockchains</h2>
      </div>

      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="font-semibold text-xl">Blockchains</h1>
          <button
            onClick={() => navigate("/Blockchain/Create")}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus size={16} /> Create Blockchain
          </button>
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
            <span className="ml-3 text-gray-600">Loading blockchains...</span>
          </div>
        )}

        {/* Table */}
        {!isLoading && (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white w-full">
            <table className="w-full text-sm min-w-[600px]">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-gray-600 font-medium">
                  <th className="px-6 py-3 text-left">ID</th>
                  <th className="px-6 py-3 text-left">Key</th>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Client</th>
                  <th className="px-6 py-3 text-left">Created</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {blockchains.length > 0 ? (
                  blockchains.map((blockchain) => (
                    <tr
                      key={blockchain.id}
                      className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                      onClick={() => navigate(`/Blockchain/${blockchain.id}`)}
                    >
                      <td className="px-6 py-3 text-left">{blockchain.id}</td>
                      <td className="px-6 py-3 text-left">{blockchain.key}</td>
                      <td className="px-6 py-3 text-left">{blockchain.name}</td>
                      <td className="px-6 py-3 text-left">
                        {blockchain.client}
                      </td>
                      <td className="px-6 py-3 text-left">
                        {new Date(blockchain.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3 text-left">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            blockchain.status === "active" ||
                            blockchain.status === "enabled"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {blockchain.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="w-full">
                      <div className="flex flex-col items-center justify-center py-16 px-6">
                        <Inbox className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          No Data
                        </h3>
                        <p className="text-sm text-gray-500 mb-6 text-center max-w-xs">
                          Get started by creating your first blockchain
                          configuration.
                        </p>
                      </div>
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

export default BlockchainComponent;
