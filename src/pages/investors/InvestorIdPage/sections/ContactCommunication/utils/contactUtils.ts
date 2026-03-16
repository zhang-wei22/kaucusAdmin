import React from "react";
import { Mail, Phone, MessageSquare } from "lucide-react";

export const getContactMethodIcon = (method: string) => {
  switch (method?.toLowerCase()) {
    case "email":
      return React.createElement(Mail, { className: "w-4 h-4" });
    case "phone":
      return React.createElement(Phone, { className: "w-4 h-4" });
    case "portal":
      return React.createElement(MessageSquare, { className: "w-4 h-4" });
    default:
      return React.createElement(Mail, { className: "w-4 h-4" });
  }
};
