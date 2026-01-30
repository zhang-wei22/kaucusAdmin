/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import NetworkTable from "../components/NetworkTable";
import {
  updateCurrency,
  getCurrency,
} from "@/features/currencies/lib/currencyApi";
import type {
  UpdateCurrencyPayload,
  Currency,
} from "@/features/currencies/lib/currency.types";

/* -------------------- Types -------------------- */

interface FormData {
  name: string;
  code: string;
  type: string;
  precision: string;
  position: string;
  iconUrl: string;
  price: string;
  status: boolean;
}

interface InputFieldProps {
  label: string;
  placeholder?: string;
  type?: string;
  value: string | number;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}

interface SelectFieldProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}

interface ApiState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

/* -------------------- Reusable Fields -------------------- */

const InputField = ({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  required = false,
  error,
  disabled = false,
}: InputFieldProps) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium text-gray-700 mb-2">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className={`h-11 w-full rounded-md border ${
        error ? "border-red-500" : "border-gray-300"
      } px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 ${
        error ? "focus:ring-red-500" : "focus:ring-blue-500"
      } focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const SelectField = ({
  label,
  options,
  value,
  onChange,
  required = false,
  error,
  disabled = false,
}: SelectFieldProps) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium text-gray-700 mb-2">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className={`h-11 w-full rounded-md border ${
        error ? "border-red-500" : "border-gray-300"
      } px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 ${
        error ? "focus:ring-red-500" : "focus:ring-blue-500"
      } focus:border-transparent cursor-pointer disabled:bg-gray-100 disabled:cursor-not-allowed`}
    >
      <option value="">Select</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option.charAt(0).toUpperCase() + option.slice(1)}
        </option>
      ))}
    </select>
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

/* -------------------- Page -------------------- */

const UpdateAsset = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Initialize form with empty values
  const [formData, setFormData] = useState<FormData>({
    name: "",
    code: "",
    type: "coin",
    precision: "",
    position: "",
    iconUrl: "",
    price: "",
    status: true,
  });

  const [apiState, setApiState] = useState<ApiState>({
    isLoading: false,
    error: null,
    success: false,
  });

  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  const [currency, setCurrency] = useState<Currency | undefined>(undefined);
  const [pageLoading, setPageLoading] = useState(true);

  // Load data from API when component mounts or id changes
  useEffect(() => {
    const loadCurrency = async () => {
      console.log("🔍 UpdateAsset - id from params:", id);
      if (id) {
        try {
          setPageLoading(true);
          const apiCurrency = await getCurrency(id);
          console.log("🔍 UpdateAsset - fetched from API:", apiCurrency);
          setCurrency(apiCurrency);
        } catch (error: any) {
          console.error("🔍 UpdateAsset - Failed to fetch from API:", error);
        } finally {
          setPageLoading(false);
        }
      } else {
        console.log("🔍 UpdateAsset - no id in params");
        setPageLoading(false);
      }
    };

    loadCurrency();
  }, [id]);

  // Load form data when currency changes
  useEffect(() => {
    if (currency) {
      setFormData({
        name: currency.name || "",
        code: currency.code || "",
        type: currency.type || "coin",
        precision: String(currency.precision || ""),
        position: String(currency.position || ""),
        iconUrl: currency.icon_url || "",
        price: String(currency.price || ""),
        status: currency.status === "enabled",
      });
    }
  }, [currency]);

  /* ==================
     Validation Logic
     ================== */
  const validateForm = useCallback((): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = "Asset name is required";
    }

    if (!formData.code.trim()) {
      errors.code = "Asset code is required";
    }

    if (!formData.type) {
      errors.type = "Type is required";
    }

    if (!formData.precision.trim()) {
      errors.precision = "Precision is required";
    } else if (
      isNaN(Number(formData.precision)) ||
      Number(formData.precision) < 0
    ) {
      errors.precision = "Precision must be a non-negative number";
    }

    if (!formData.position.trim()) {
      errors.position = "Position is required";
    } else if (
      isNaN(Number(formData.position)) ||
      Number(formData.position) < 0
    ) {
      errors.position = "Position must be a non-negative number";
    }

    if (formData.price && isNaN(Number(formData.price))) {
      errors.price = "Price must be a valid number";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData]);

  /* ==================
     Form Handlers
     ================== */

  const handleInputChange = (
    field: keyof Omit<FormData, "status">,
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field when user starts typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleStatusChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, status: checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (!currency?.code) {
      setApiState({
        isLoading: false,
        error: "Currency code not found",
        success: false,
      });
      return;
    }

    setApiState({ isLoading: true, error: null, success: false });

    try {
      const payload: UpdateCurrencyPayload = {
        name: formData.name,
        status: formData.status ? "enabled" : "disabled",
        // NOTE: 'code' and 'type' are immutable fields and cannot be updated
        // Only send fields that can actually be modified
        precision: formData.precision,
        position: formData.position,
        icon_url: formData.iconUrl,
        price: formData.price || "0",
      };

      console.log(
        "🔍 UpdateAsset - Submitting update for code:",
        currency.code,
      );
      console.log("🔍 UpdateAsset - Payload:", payload);

      const response = await updateCurrency(currency.code, payload);
      console.log("🔍 UpdateAsset - Update successful:", response);

      setApiState({ isLoading: false, error: null, success: true });

      // Navigate back with refresh param to trigger data refetch
      setTimeout(() => {
        navigate("/exchange/currencies?refresh=true");
      }, 2000);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to update asset";

      setApiState({
        isLoading: false,
        error: errorMessage,
        success: false,
      });

      console.error("Error updating asset:", error);
    }
  };

  /* -------------------- Guard Render -------------------- */

  if (pageLoading) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-600">Loading currency data...</p>
      </div>
    );
  }

  if (!currency) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-600">Currency not found</p>
        <button
          onClick={() => navigate("/exchange/currencies")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md"
        >
          Go back
        </button>
      </div>
    );
  }

  /* -------------------- UI -------------------- */

  return (
    <div className="flex flex-col p-4 md:p-8 items-start w-full">
      {/* Breadcrumb */}
      <div className="flex gap-4 items-center font-medium mb-6 text-sm md:text-lg">
        <h2 className="text-gray-600">Exchange</h2>
        <h2 className="text-gray-600">/</h2>
        <h2
          onClick={() => navigate("/exchange/currencies")}
          className="text-gray-600 cursor-pointer hover:text-gray-900"
        >
          Currencies
        </h2>
        <h2 className="text-gray-900">/</h2>
        <h2>Update Asset</h2>
      </div>

      <h1 className="font-semibold text-2xl mb-8">Update Asset</h1>

      {/* Success Alert */}
      {apiState.success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg w-full">
          <p className="text-green-800 font-medium">
            Asset updated successfully! Redirecting...
          </p>
        </div>
      )}

      {/* Error Alert */}
      {apiState.error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg w-full">
          <p className="text-red-800 font-medium">{apiState.error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="w-full">
        <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left */}
            <div className="space-y-6">
              <div className="flex justify-between items-start gap-6">
                <div className="flex-1">
                  <InputField
                    label="Name"
                    value={formData.name}
                    required
                    error={validationErrors.name}
                    disabled={apiState.isLoading}
                    onChange={(v) => handleInputChange("name", v)}
                  />
                </div>
                <div className="flex items-center gap-4 mt-6">
                  <label className="text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <Switch
                    checked={formData.status}
                    disabled={apiState.isLoading}
                    onCheckedChange={handleStatusChange}
                  />
                </div>
              </div>

              <InputField
                label="Code"
                value={formData.code}
                required
                error={validationErrors.code}
                disabled={true}
                onChange={(v) => handleInputChange("code", v)}
              />
              <p className="text-xs text-gray-500 -mt-4">
                Code cannot be changed (unique identifier)
              </p>

              <SelectField
                label="Type"
                options={["coin", "fiat"]}
                value={formData.type}
                required
                error={validationErrors.type}
                disabled={true}
                onChange={(v) => handleInputChange("type", v)}
              />
              <p className="text-xs text-gray-500 -mt-4">
                Type cannot be changed after creation
              </p>

              <InputField
                label="Precision"
                type="number"
                value={formData.precision}
                required
                error={validationErrors.precision}
                disabled={apiState.isLoading}
                onChange={(v) => handleInputChange("precision", v)}
              />
            </div>

            {/* Right */}
            <div className="space-y-6">
              <InputField
                label="Position"
                type="number"
                value={formData.position}
                required
                error={validationErrors.position}
                disabled={apiState.isLoading}
                onChange={(v) => handleInputChange("position", v)}
              />

              <InputField
                label="Icon URL"
                value={formData.iconUrl}
                disabled={apiState.isLoading}
                onChange={(v) => handleInputChange("iconUrl", v)}
              />

              <InputField
                label="Price"
                type="number"
                value={formData.price}
                disabled={apiState.isLoading}
                onChange={(v) => handleInputChange("price", v)}
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={() => navigate("/exchange/currencies")}
              disabled={apiState.isLoading}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50 transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={apiState.isLoading}
              className="px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {apiState.isLoading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Updating...
                </>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </div>
      </form>

      <NetworkTable />
      <div className="flex justify-end mt-8 mx-auto">
        <button
          onClick={() =>
            navigate(`/exchange/currencies/${currency?.id}/network/create`)
          }
          disabled={apiState.isLoading}
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed"
        >
          ADD NETWORK
        </button>
      </div>
    </div>
  );
};

export default UpdateAsset;
