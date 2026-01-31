"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Server, Check, ChevronDown } from "lucide-react";
import { createService } from "@/features/services/lib/servicesApi";
import Notification from "@/components/ui/Notification";
import { Button } from "@/components/ui/button";

export interface CreateServiceFormData {
  code: string;
  name: string;
  description: string;
}

interface Props {
  onClose: () => void;
}

// Example dropdown values (these can come dynamically later)
const SERVICE_OPTIONS = [
  { value: "spot", label: "Spot Market" },
  { value: "futures", label: "Futures Market" },
  { value: "private_market", label: "Private Market" },
];

const CreateServiceModal: React.FC<Props> = ({ onClose }) => {
  const [formData, setFormData] = useState<CreateServiceFormData>({
    code: "",
    name: "",
    description: "",
  });

  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close modal on ESC
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [onClose]);

  const handleSubmit = async () => {
    try {
      if (!formData.code || !formData.name || !formData.description) {
        setNotification({ message: "All fields are required", type: "error" });
        return;
      }

      await createService(formData);

      setNotification({
        message: "Service created successfully",
        type: "success",
      });

      setTimeout(onClose, 800);
    } catch (error: any) {
      setNotification({
        message:
          error.response?.data?.message || "Failed to create service",
        type: "error",
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[640px] rounded-xl border border-border bg-card shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Server size={18} className="text-primary" />
            </div>
            <h2 className="text-lg font-semibold">New Service</h2>
          </div>

          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5 space-y-5">
          {/* Custom Dropdown */}
          <div ref={dropdownRef} className="relative">
            <label className="text-sm font-medium text-muted-foreground">
              Service Type
            </label>

            <button
              onClick={() => setOpen((v) => !v)}
              className="mt-1 w-full flex items-center justify-between rounded-lg border border-border bg-gray-100 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200"
            >
              <span>
                {SERVICE_OPTIONS.find(o => o.value === formData.code)?.label || "Select service type"}
              </span>
              <ChevronDown size={16} className={`ml-2 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
              <div className="absolute z-10 mt-1 w-full rounded-lg border border-border bg-gray-100 shadow-lg overflow-hidden">
                {SERVICE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setFormData((p) => ({ ...p, code: opt.value }));
                      setOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-200"
                  >
                    {opt.label}
                    {formData.code === opt.value && <Check size={14} />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Name */}
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Service Name
            </label>
            <input
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              placeholder="e.g. Spots Market"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-muted-foreground">
              Description
            </label>
            <textarea
              rows={3}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm resize-none"
              placeholder="Brief description of the service"
              value={formData.description}
              onChange={(e) =>
                setFormData((p) => ({ ...p, description: e.target.value }))
              }
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Service</Button>
        </div>

        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
      </div>
    </div>
  );
};

export default CreateServiceModal;
