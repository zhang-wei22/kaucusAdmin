"use client";

import React, { useState } from "react";
import { SUSPEND_COMPANY_SERVICE } from "../lib/companyServicesApi";
import type { CompanyService } from "../lib/companyServices.types";
import { X } from "lucide-react";

interface Props {
  service: CompanyService;
  onSuccess: () => void;
  onClose: () => void;
}

const SuspendCompanyServiceModal: React.FC<Props> = ({
  service,
  onSuccess,
  onClose,
}) => {
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSuspend = async () => {
    if (!reason.trim()) return;

    try {
      setLoading(true);

      await SUSPEND_COMPANY_SERVICE({
        company_id: service.company_id,
        service_id: service.service_id,
        reason,
      });

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Failed to suspend company service", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Suspend Company Service
          </h3>
          <button onClick={onClose}>
            <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Suspension Reason
            </label>
            <textarea
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter reason for suspension"
              className="w-full border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          <button
            onClick={handleSuspend}
            disabled={!reason.trim() || loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition"
          >
            {loading ? "Suspending..." : "Continue with Suspension"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuspendCompanyServiceModal;
