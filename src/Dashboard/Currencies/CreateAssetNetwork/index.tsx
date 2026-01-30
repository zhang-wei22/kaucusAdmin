import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { DUMMY_CURRENCIES } from "../utils";
import NetworkPropertiesSection from "../components/NetworkPropertiesSection";

/* ======================
   TYPES
====================== */
interface NetworkFormData {
  // name: string;
  blockchainKey: string;
  parentCurrency: string;
  subunits: string;
  minCollectionAmount: string;
  minDepositAmount: string;
  withdrawalFee: string;
  minWithdrawalAmount: string;
  status: boolean;
  deposit: boolean;
  withdrawal: boolean;
  autoUpdate: boolean;
}

interface InputFieldProps {
  label: string;
  placeholder?: string;
  type?: string;
  value: string | number;
  onChange: (value: string) => void;
}

interface SelectFieldProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

/* ======================
   REUSABLE FIELDS
====================== */
const InputField = ({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
}: InputFieldProps) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium text-gray-700 mb-2">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </div>
);

const SelectField = ({ label, options, value, onChange }: SelectFieldProps) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium text-gray-700 mb-2">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
    >
      <option value="">Select</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </div>
);

/* ======================
   MAIN COMPONENT
====================== */
const CreateAssetNetwork = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const currency = DUMMY_CURRENCIES.find((item) => item.id === Number(id));

  const [formData, setFormData] = useState<NetworkFormData>({
    // name: "none",
    blockchainKey: "",
    parentCurrency: "",
    subunits: "",
    minCollectionAmount: "",
    minDepositAmount: "",
    withdrawalFee: "",
    minWithdrawalAmount: "",
    status: true,
    deposit: true,
    withdrawal: true,
    autoUpdate: false,
  });

  const handleInputChange = (
    field: keyof Omit<
      NetworkFormData,
      "status" | "deposit" | "withdrawal" | "autoUpdate"
    >,
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleToggleChange = (
    field: "status" | "deposit" | "withdrawal" | "autoUpdate",
    checked: boolean,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Create Asset Network:", formData);
  };

  return (
    <div className="flex flex-col p-4 md:p-8 w-full">
      {/* Breadcrumb */}
      <div className="flex gap-4 items-center font-medium mb-6">
        <h2 className="text-gray-600">Exchange</h2>
        <h2 className="text-gray-600">/</h2>
        <h2
          onClick={() => navigate(`/exchange/currencies/${currency?.id}`)}
          className="text-gray-600 cursor-pointer"
        >
          Update Currency
        </h2>
        <h2 className="text-gray-600">/</h2>
        <h2 className="text-gray-900">Create Asset Network</h2>
      </div>

      <h1 className="font-semibold text-2xl mb-8">Create Asset Network</h1>

      <form onSubmit={handleSubmit} className="w-full">
        <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              <div className="flex justify-between items-center gap-6">
                <h1 className="font-semibold text-3xl">nonye</h1>
                <div className="flex items-center gap-4 mt-6">
                  <label className="text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <Switch
                    checked={formData.status}
                    onCheckedChange={(checked) =>
                      handleToggleChange("status", checked)
                    }
                  />
                </div>
              </div>

              <SelectField
                label="Blockchain Key"
                options={["ERC20", "TRC20", "BEP20"]}
                value={formData.blockchainKey}
                onChange={(value) => handleInputChange("blockchainKey", value)}
              />

              <SelectField
                label="Parent Currency (optional)"
                options={["USDT", "BTC", "ETH"]}
                value={formData.parentCurrency}
                onChange={(value) => handleInputChange("parentCurrency", value)}
              />

              <InputField
                label="Subunits"
                type="number"
                value={formData.subunits}
                onChange={(value) => handleInputChange("subunits", value)}
              />

              <InputField
                label="Min Collection Amount"
                type="number"
                value={formData.minCollectionAmount}
                onChange={(value) =>
                  handleInputChange("minCollectionAmount", value)
                }
              />
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Deposit
                </label>
                <Switch
                  checked={formData.deposit}
                  onCheckedChange={(checked) =>
                    handleToggleChange("deposit", checked)
                  }
                />
              </div>

              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Withdrawal
                </label>
                <Switch
                  checked={formData.withdrawal}
                  onCheckedChange={(checked) =>
                    handleToggleChange("withdrawal", checked)
                  }
                />
              </div>

              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Auto Update
                </label>
                <Switch
                  checked={formData.autoUpdate}
                  onCheckedChange={(checked) =>
                    handleToggleChange("autoUpdate", checked)
                  }
                />
              </div>

              <InputField
                label="Min Deposit Amount"
                type="number"
                value={formData.minDepositAmount}
                onChange={(value) =>
                  handleInputChange("minDepositAmount", value)
                }
              />

              <InputField
                label="Withdrawal Fee"
                type="number"
                value={formData.withdrawalFee}
                onChange={(value) => handleInputChange("withdrawalFee", value)}
              />

              <InputField
                label="Min Withdrawal Amount"
                type="number"
                value={formData.minWithdrawalAmount}
                onChange={(value) =>
                  handleInputChange("minWithdrawalAmount", value)
                }
              />
            </div>
          </div>

          <div className="flex justify-end mt-8">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
      <NetworkPropertiesSection />
    </div>
  );
};

export default CreateAssetNetwork;
