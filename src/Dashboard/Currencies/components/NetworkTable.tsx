import { Inbox } from "lucide-react";

const NetworkTable = () => {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white w-full mt-4">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr className="text-gray-600 font-medium">
            <th className="px-6 py-3 text-left">ID</th>
            <th className="px-6 py-3 text-left">Key</th>
            <th className="px-6 py-3 text-left">Min Deposit</th>
            <th className="px-6 py-3 text-left">Min withdrawal</th>
            <th className="px-6 py-3 text-right pr-10">Subunits</th>
            <th className="px-6 py-3 text-right pr-10">Deposit Enabled</th>
            <th className="px-6 py-3 text-right pr-10">Withdrawal Enabled</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={7} className="w-full">
              <div className="flex flex-col items-center justify-center py-16 px-6">
                <Inbox className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  No Data
                </h3>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default NetworkTable