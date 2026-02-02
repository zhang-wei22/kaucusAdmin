import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UPDATE_SERVICE_PLAN_STATUS } from "../lib/servicePlansApi";

interface UpdateServicePlanModalProps {
  planId: string;
  currentName: string;
  onClose: () => void;
  onUpdated: () => void;
}

export default function UpdateServicePlanModal({
  planId,
  currentName,
  onClose,
  onUpdated,
}: UpdateServicePlanModalProps) {
  const [name, setName] = useState(currentName);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    if (!name.trim()) return;

    setLoading(true);
    try {
      await UPDATE_SERVICE_PLAN_STATUS({
        plan_id: planId,
        status: true, // API expects boolean for status toggle
      });
      onUpdated();
      onClose();
    } catch (error) {
      console.error("Failed to update service plan:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 mx-auto">
      <h2 className="text-xl font-semibold mb-4">Update Plan</h2>

      <div className="flex flex-col gap-4">
        <label className="text-sm font-medium text-gray-700">Plan Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={onClose}
          disabled={loading}
          className="text-gray-600"
        >
          Cancel
        </Button>
        <Button
          onClick={handleUpdate}
          disabled={loading}
          className="bg-[#1570EF] text-white"
        >
          {loading ? "Updating..." : "Update"}
        </Button>
      </div>
    </div>
  );
}
