"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

interface Props {
  onClose: () => void;
  onSubmit: (payload: {
    name: string;
    issuer_type: string;
    registration_number: string;
    country: string;
  }) => Promise<void>;
}

const CreateBondIssuerModal: React.FC<Props> = ({ onClose, onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    issuer_type: "company",
    registration_number: "",
    country: "",
  });

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-lg">Create Bond Issuer</h3>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="space-y-3">
          {[
            { label: "Name", key: "name" },
            { label: "Registration Number", key: "registration_number" },
            { label: "Country", key: "country" },
          ].map((field) => (
            <input
              key={field.key}
              placeholder={field.label}
              className="w-full border rounded-lg px-3 py-2"
              value={(form as any)[field.key]}
              onChange={(e) =>
                setForm({ ...form, [field.key]: e.target.value })
              }
            />
          ))}
        </div>

        <button
          onClick={() => onSubmit(form)}
          className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
        >
          Create Issuer
        </button>
      </div>
    </div>
  );
};

export default CreateBondIssuerModal;
