"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface NotificationProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({
  message,
  type = "success",
  onClose,
}) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`
        fixed top-6 right-6 z-[100]
        w-full max-w-sm
        rounded-xl shadow-lg border
        p-4 flex items-start gap-3
        animate-slide-in
        ${
          type === "error"
            ? "bg-red-50 border-red-200"
            : "bg-white border-gray-200"
        }
      `}
    >
      {/* Accent bar */}
      <div
        className={`w-1 h-full rounded-full ${
          type === "error" ? "bg-red-500" : "bg-blue-600"
        }`}
      />

      {/* Message */}
      <div className="flex-1">
        <p
          className={`text-sm font-medium ${
            type === "error" ? "text-red-700" : "text-gray-800"
          }`}
        >
          {message}
        </p>
      </div>

      {/* Close */}
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-gray-600"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Notification;
