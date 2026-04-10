/* eslint-disable @typescript-eslint/no-explicit-any */
import { CREATE_PERMISSION } from "@/features/permissions/lib/RolesPermissionApi";
import { useState, useEffect } from "react";
import { X, Loader2, Check, AlertCircle } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function CreatePermissionModal({
  open,
  onClose,
  onSuccess,
}: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [formData, setFormData] = useState({
    role: "",
    verb: "GET",
    path: "",
    action: "ACCEPT",
    topic: "",
  });

  // Auto-hide notification after 3 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  if (!open) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreate = async () => {
    setError(null);

    if (
      !formData.role ||
      !formData.verb ||
      !formData.path ||
      !formData.action
    ) {
      setError("All fields except Topic are required");
      return;
    }

    setIsLoading(true);

    try {
      await CREATE_PERMISSION({
        role: formData.role,
        verb: formData.verb as any,
        path: formData.path,
        action: formData.action as any,
        topic: formData.topic,
      });

      // Show success notification
      setNotification({
        type: "success",
        message: "Permission created successfully!",
      });

      // Reset form
      setFormData({
        role: "",
        verb: "GET",
        path: "",
        action: "ACCEPT",
        topic: "",
      });

      // Wait a bit before closing so user sees the notification
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 1500);
    } catch (err: any) {
      const errorMsg = err.message || "Failed to create permission";
      setError(errorMsg);
      setNotification({
        type: "error",
        message: errorMsg,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Create Permission
          </h2>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-1 hover:bg-gray-100 rounded-lg disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          {/* Role */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a role</option>
              <option value="superadmin">Superadmin</option>
              <option value="admin">Admin</option>
              <option value="broker">Broker</option>
              <option value="dealer">Dealer</option>
              <option value="market-maker">Market Maker</option>
              <option value="accountant">Accountant</option>
              <option value="compliance">Compliance</option>
              <option value="technical">Technical</option>
              <option value="support">Support</option>
              <option value="trader">Trader</option>
              <option value="member">Member</option>
            </select>
          </div>

          {/* Verb */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Verb <span className="text-red-500">*</span>
            </label>
            <select
              name="verb"
              value={formData.verb}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">ALL</option>
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>

          {/* Path */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Path <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="path"
              value={formData.path}
              onChange={handleChange}
              placeholder="e.g., api/v2/users"
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Action */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Action <span className="text-red-500">*</span>
            </label>
            <select
              name="action"
              value={formData.action}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ACCEPT">ACCEPT</option>
              <option value="AUDIT">AUDIT</option>
              <option value="DROP">DROP</option>
            </select>
          </div>

          {/* Topic */}
          <div>
            <label className="text-sm font-medium text-gray-700">Topic</label>
            <input
              type="text"
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              placeholder="Leave empty for EMPTY"
              className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-100 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={handleCreate}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading && <Loader2 size={16} className="animate-spin" />}
            {isLoading ? "Creating..." : "Create Permission"}
          </button>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div
            className={`mt-4 p-4 rounded-lg flex items-center gap-3 text-sm animate-in fade-in slide-in-from-bottom-2 ${
              notification.type === "success"
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {notification.type === "success" ? (
              <Check size={18} className="flex-shrink-0" />
            ) : (
              <AlertCircle size={18} className="flex-shrink-0" />
            )}
            <span>{notification.message}</span>
          </div>
        )}
      </div>
    </div>
  );
}
