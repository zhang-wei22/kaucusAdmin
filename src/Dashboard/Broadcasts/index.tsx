import React, { useMemo, useState } from "react";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";

type Broadcast = {
  id: string;
  state: "PENDING" | "ACTIVE" | "COMPLETED";
  title: string;
  url: string;
};

const MOCK_BROADCASTS: Broadcast[] = [
  { id: "AUTO", state: "PENDING", title: "Title", url: "URL" },
];

const StateBadge: React.FC<{ state: Broadcast["state"] }> = ({ state }) => {
  const styles: Record<Broadcast["state"], string> = {
    PENDING: "bg-yellow-100 text-yellow-700",
    ACTIVE: "bg-green-100 text-green-700",
    COMPLETED: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`px-3 py-1 text-xs font-medium rounded-full ${styles[state]}`}
    >
      {state}
    </span>
  );
};

const Broadcasts = () => {
  const [data] = useState<Broadcast[]>(MOCK_BROADCASTS);
  const [page, setPage] = useState(1);
  const perPage = 10;

  const pageItems = useMemo(() => {
    const start = (page - 1) * perPage;
    return data.slice(start, start + perPage);
  }, [data, page]);

  const totalPages = Math.ceil(data.length / perPage);

  return (
    <div className="flex flex-col p-8 gap-8 items-start w-full">
      <div className="flex gap-4 items-center font-medium">
        <h2 className="text-gray-600">Settings</h2>
        <h2>/</h2>
        <h2>Broadcasts</h2>
      </div>

      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="font-semibold text-xl">Broadcasts</h1>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus size={16} /> Create
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-sm min-w-[600px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-gray-600 font-medium">
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">State</th>
                <th className="px-6 py-3 text-left">Title</th>
                <th className="px-6 py-3 text-left">URL</th>
                <th className="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {pageItems.map((broadcast) => (
                <tr key={broadcast.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-900">{broadcast.id}</td>

                  <td className="px-6 py-4">
                    <StateBadge state={broadcast.state} />
                  </td>

                  <td className="px-6 py-4">
                    <textarea
                      name="title"
                      id="title"
                      value={broadcast.title}
                      placeholder="Title"
                      className="border border-gray-300 rounded px-3 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-200"
                      rows={1}
                    ></textarea>
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    <input
                      type="text"
                      value={broadcast.url}
                      placeholder="URL"
                      className="border border-gray-300 rounded px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </td>

                  <td className="px-6 py-4">
                    <button className="px-4 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                      Create
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {pageItems.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No broadcasts found
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing {(page - 1) * perPage + 1} -{" "}
              {Math.min(page * perPage, data.length)} of {data.length}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }).map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`px-3 py-1 rounded text-sm ${
                        pageNum === page
                          ? "bg-gray-900 text-white"
                          : "border border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Broadcasts;
