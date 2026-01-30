import { useState } from "react";
import { ChevronLeft, ChevronRight, Edit2, Trash2 } from "lucide-react";

const FeesSchedule = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  interface FeesScheduleType {
    id: number;
    group: string;
    market: string;
    makerFee: string;
    takerFee: string;
  }

  const feesSchedule: FeesScheduleType[] = [
    {
      id: 0,
      group: "Maker",
      market: "ANY",
      makerFee: "0.0%",
      takerFee: "0.1%",
    },
    {
      id: 1,
      group: "VIP-3",
      market: "ANY",
      makerFee: "0.0%",
      takerFee: "0.04%",
    },
    {
      id: 2,
      group: "VIP-2",
      market: "ANY",
      makerFee: "0.0443%",
      takerFee: "0.003%",
    },
    {
      id: 3,
      group: "VIP-1",
      market: "ANY",
      makerFee: "0.0002%",
      takerFee: "0.001%",
    },
    {
      id: 4,
      group: "VIP-0",
      market: "ANY",
      makerFee: "0.0001%",
      takerFee: "0.00021%",
    },
  ];

  const totalPages = Math.ceil(feesSchedule.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = feesSchedule.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="flex p-4 md:p-8 flex-col w-full items-start gap-8">
      <div className="flex gap-4 items-center font-medium">
        <h2 className="text-gray-600">Settings</h2>
        <h2>/</h2>
        <h2>Fees Schedules</h2>
      </div>

      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="font-semibold text-xl">Fees Schedules</h1>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white w-full">
          <table className="w-full text-sm min-w-[600px]">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-gray-600 font-medium">
                <th className="px-6 py-3 text-left">id</th>
                <th className="px-6 py-3 text-left">Group</th>
                <th className="px-6 py-3 text-left">Market</th>
                <th className="px-6 py-3 text-left">Maker fee</th>
                <th className="px-6 py-3 text-left">Taker fee</th>
                <th className="px-6 py-3 text-left"></th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((fee) => (
                <tr
                  key={fee.id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-6 py-3 text-left">{fee.id}</td>
                  <td className="px-6 py-3 text-left">{fee.group}</td>
                  <td className="px-6 py-3 text-left">{fee.market}</td>
                  <td className="px-6 py-3 text-left">{fee.makerFee}</td>
                  <td className="px-6 py-3 text-left">{fee.takerFee}</td>
                  <td className="px-6 py-3 text-right flex gap-3 justify-end">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Edit2 size={16} className="text-gray-600" />
                    </button>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <Trash2 size={16} className="text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Footer */}
          <div className="flex items-center justify-end gap-4 py-6 px-6 border-t border-gray-200 bg-gray-50">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="p-2 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft size={18} className="text-gray-600" />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-lg font-medium transition ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}
            </div>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronRight size={18} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeesSchedule;
