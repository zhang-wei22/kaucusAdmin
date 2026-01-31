"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Check, ChevronDown } from "lucide-react";
import { CREATE_SERVICE_PLAN } from "../lib/servicePlansApi";
import type { CreateServicePlanPayload } from "../lib/servicePlans.types";

interface Props {
  serviceId: string;
  onClose: () => void;
  onCreated: () => void;
}

// Dropdown options
const BILLING_OPTIONS: { value: CreateServicePlanPayload["billing_cycle"]; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "one_time", label: "One Time" },
  { value: "per_trade", label: "Per Trade" },
  { value: "yearly", label: "Yearly" },
];


export default function CreateServicePlanModal({
  serviceId,
  onClose,
  onCreated,
}: Props) {
  const [form, setForm] = useState<CreateServicePlanPayload>({
    service_id: serviceId,
    plan_name: "",
    fee_amount: 0,
    currency: "NGN",
    billing_cycle: "monthly",
  });

  const [loading, setLoading] = useState(false);

  // Dropdown state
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "fee_amount" ? Number(value) : value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await CREATE_SERVICE_PLAN(form);
      onCreated();
      onClose();
    } catch (error) {
      console.error("Failed to create service plan", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-zinc-900">
            Add Service Plan
          </h3>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-5">
          {/* Plan Name */}
          <div>
            <label className="block text-sm font-medium text-zinc-700">
              Plan Name
            </label>
            <input
              name="plan_name"
              value={form.plan_name}
              onChange={handleChange}
              placeholder="e.g. Premium"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
            />
          </div>

          {/* Fee Amount */}
          <div>
            <label className="block text-sm font-medium text-zinc-700">
              Fee Amount
            </label>
            <input
              type="number"
              name="fee_amount"
              value={form.fee_amount || ""}
              onChange={handleChange}
              placeholder="50000"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
            />
          </div>

          {/* Currency + Billing Cycle */}
          <div className="grid grid-cols-2 gap-4">
            {/* Currency */}
            <div>
              <label className="block text-sm font-medium text-zinc-700">
                Currency
              </label>
              <input
                name="currency"
                value={form.currency}
                onChange={handleChange}
                className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
              />
            </div>

            {/* Billing Cycle */}
            <div ref={dropdownRef} className="relative">
              <label className="block text-sm font-medium text-zinc-700">
                Billing Cycle
              </label>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="mt-1 w-full flex items-center justify-between rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900"
              >
                {BILLING_OPTIONS.find(o => o.value === form.billing_cycle)?.label}
                <ChevronDown
                  size={16}
                  className={`ml-2 transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>

              {open && (
                <div className="absolute z-10 mt-1 w-full rounded-md border border-zinc-300 bg-white shadow-lg overflow-hidden">
                  {BILLING_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setForm((prev) => ({ ...prev, billing_cycle: opt.value }));
                        setOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 text-sm text-zinc-900 hover:bg-zinc-100"
                    >
                      {opt.label}
                      {form.billing_cycle === opt.value && <Check size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="border-zinc-300 text-zinc-700 hover:bg-zinc-100"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading || !form.plan_name || !form.fee_amount}
            className="bg-zinc-900 text-white hover:bg-zinc-800 disabled:opacity-50"
          >
            {loading ? "Creating…" : "Create Plan"}
          </Button>
        </div>
      </div>
    </div>
  );
}
