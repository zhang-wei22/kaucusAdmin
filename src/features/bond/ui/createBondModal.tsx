"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

interface Props {
  issuers: { id: string; name: string }[];
  onClose: () => void;
  onSubmit: (payload: any) => Promise<void>;
}

const CreateBondModal: React.FC<Props> = ({ issuers, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    issuer_id: "",
    symbol: "",
    name: "",
    bond_type: "fixed",
    face_value: "",
    currency: "",
    coupon_rate: "",
    coupon_frequency: "",
    issue_date: "",
    maturity_date: "",
    total_supply: "",
  });

  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
    if (key === "issue_date" && form.maturity_date && value > form.maturity_date) {
      setForm({ ...form, maturity_date: "" }); // Reset maturity if before issue date
    }
  };

const handleSubmit = () => {
  const payload = {
    issuer_id: form.issuer_id,
    symbol: form.symbol,
    name: form.name,
    bond_type: form.bond_type,
    face_value: parseFloat(form.face_value),
    currency: form.currency,
    coupon_rate: parseFloat(form.coupon_rate),
    coupon_frequency: parseInt(form.coupon_frequency),
    total_supply: parseInt(form.total_supply),

    // ✅ FIXED DATE FORMAT
    issue_date: new Date(form.issue_date).toISOString(),
    maturity_date: new Date(form.maturity_date).toISOString(),
  };

  onSubmit(payload);
};


  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center overflow-y-auto p-4">
      <div className="bg-white w-full max-w-md sm:max-w-lg rounded-xl shadow-lg p-6 max-h-[calc(100vh-2rem)] overflow-y-auto relative">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-xl">Create Bond</h3>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 gap-4">
          {/* Issuer */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Issuer</label>
            <select
              className="border rounded-lg px-3 py-2"
              value={form.issuer_id}
              onChange={(e) => handleChange("issuer_id", e.target.value)}
            >
              <option value="">Select Issuer</option>
              {issuers.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </select>
          </div>

          {/* Symbol */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Symbol</label>
            <input
              type="text"
              placeholder="Symbol"
              className="border rounded-lg px-3 py-2"
              value={form.symbol}
              onChange={(e) => handleChange("symbol", e.target.value)}
            />
          </div>

          {/* Name */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              placeholder="Name"
              className="border rounded-lg px-3 py-2"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>

          {/* Bond Type */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Bond Type</label>
            <select
              className="border rounded-lg px-3 py-2"
              value={form.bond_type}
              onChange={(e) => handleChange("bond_type", e.target.value)}
            >
              <option value="fixed">Fixed</option>
              <option value="floating">Floating</option>
            </select>
          </div>

          {/* Face Value */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Face Value</label>
            <input
              type="number"
              placeholder="Face Value"
              className="border rounded-lg px-3 py-2"
              value={form.face_value}
              onChange={(e) => handleChange("face_value", e.target.value)}
            />
          </div>

          {/* Currency */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Currency</label>
            <input
              type="text"
              placeholder="Currency"
              className="border rounded-lg px-3 py-2"
              value={form.currency}
              onChange={(e) => handleChange("currency", e.target.value)}
            />
          </div>

          {/* Coupon Rate */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Coupon Rate (%)</label>
            <input
              type="number"
              placeholder="Coupon Rate"
              className="border rounded-lg px-3 py-2"
              value={form.coupon_rate}
              onChange={(e) => handleChange("coupon_rate", e.target.value)}
            />
          </div>

          {/* Coupon Frequency */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Coupon Frequency (Months)</label>
            <input
              type="number"
              placeholder="Coupon Frequency"
              className="border rounded-lg px-3 py-2"
              value={form.coupon_frequency}
              onChange={(e) => handleChange("coupon_frequency", e.target.value)}
            />
          </div>

          {/* Issue Date */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Issue Date</label>
            <input
              type="date"
              className="border rounded-lg px-3 py-2"
              min={today}
              value={form.issue_date}
              onChange={(e) => handleChange("issue_date", e.target.value)}
            />
          </div>

          {/* Maturity Date */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Maturity Date</label>
            <input
              type="date"
              className="border rounded-lg px-3 py-2"
              min={form.issue_date || today}
              value={form.maturity_date}
              onChange={(e) => handleChange("maturity_date", e.target.value)}
            />
          </div>

          {/* Total Supply */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Total Supply</label>
            <input
              type="number"
              placeholder="Total Supply"
              className="border rounded-lg px-3 py-2"
              value={form.total_supply}
              onChange={(e) => handleChange("total_supply", e.target.value)}
            />
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
        >
          Create Bond
        </button>
      </div>
    </div>
  );
};

export default CreateBondModal;
