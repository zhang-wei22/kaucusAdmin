import { Check, Clock, AlertCircle, FileText } from "lucide-react";
import React from "react";

export const getDocStatusVariant = (
  status: string,
): "success" | "warning" | "destructive" | "primary" | "muted" | "info" => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "success";
    case "pending":
      return "warning";
    case "rejected":
      return "destructive";
    default:
      return "muted";
  }
};

export const getDocStatusIcon = (status: string) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return React.createElement(Check, {
        className: "w-4 h-4 text-green-500",
      });
    case "pending":
      return React.createElement(Clock, {
        className: "w-4 h-4 text-yellow-500",
      });
    case "rejected":
      return React.createElement(AlertCircle, {
        className: "w-4 h-4 text-red-500",
      });
    default:
      return React.createElement(FileText, {
        className: "w-4 h-4 text-gray-500",
      });
  }
};
