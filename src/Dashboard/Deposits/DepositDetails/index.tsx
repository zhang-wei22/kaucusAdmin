/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader, Copy, CheckCircle } from "lucide-react";
import { GET_DEPOSIT } from "@/features/deposit/lib/depositApi";
import type { Deposit } from "@/features/deposit/lib/deposit.types";

const DepositDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [deposit, setDeposit] = useState<Deposit | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const fetchDeposit = async () => {
      if (!id) return;

      setIsLoading(true);
      setError(null);

      try {
        const data = await GET_DEPOSIT(id);
        if (data) {
          setDeposit(data);
        } else {
          setError("Failed to load deposit details");
        }
      } catch (err: any) {
        setError(err.message || "Failed to load deposit details");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDeposit();
  }, [id]);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case "submitted":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "failed":
        return "bg-red-100 text-red-800";
      case "cancelled":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const DetailField = ({
    label,
    value,
    copyable = false,
  }: {
    label: string;
    value: string | number | null | undefined;
    copyable?: boolean;
  }) => {
    const displayValue =
      value === null || value === undefined ? "N/A" : String(value);
    const isLongText = displayValue.length > 40;

    return (
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-600 mb-1">{label}</p>
        <div className="flex items-center gap-2">
          <p
            className={`text-gray-900 font-medium ${
              isLongText ? "break-all text-sm" : ""
            }`}
          >
            {displayValue}
          </p>
          {copyable && displayValue !== "N/A" && (
            <button
              onClick={() => copyToClipboard(displayValue, label)}
              className="flex-shrink-0 p-1 hover:bg-gray-100 rounded transition"
              title="Copy to clipboard"
            >
              {copiedField === label ? (
                <CheckCircle size={16} className="text-green-600" />
              ) : (
                <Copy size={16} className="text-gray-400 hover:text-gray-600" />
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full min-h-screen bg-gray-50">
      <div className="p-4 md:p-8 flex flex-col gap-8">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>

        {/* Breadcrumb */}
        <div className="flex gap-2 items-center text-sm text-gray-600">
          <span>Accountings</span>
          <span>/</span>
          <span>Deposits</span>
          <span>/</span>
          <span className="text-gray-900 font-medium">Details</span>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader size={32} className="animate-spin text-blue-600" />
            <span className="ml-3 text-gray-600">
              Loading deposit details...
            </span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Details */}
        {!isLoading && deposit && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 md:p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">
              Deposit Details
            </h1>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div>
                <DetailField label="ID" value={deposit.id} />
                <DetailField label="Member" value={deposit.email} />
                <DetailField label="Amount" value={deposit.amount} />
                <DetailField label="Fee" value={deposit.fee} />
                <DetailField
                  label="Currency"
                  value={deposit.currency.toUpperCase()}
                />
                <DetailField label="Type" value={deposit.type} />
              </div>

              {/* Right Column */}
              <div>
                <DetailField
                  label="Date"
                  value={new Date(deposit.created_at).toLocaleString("en-US", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                />
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    State
                  </p>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStateColor(
                      deposit.state,
                    )}`}
                  >
                    {deposit.state.charAt(0).toUpperCase() +
                      deposit.state.slice(1)}
                  </span>
                </div>
                <DetailField label="TID" value={deposit.tid} copyable />
                <DetailField label="UID" value={deposit.uid} copyable />
                <DetailField
                  label="Blockchain Key"
                  value={deposit.blockchain_key}
                />
                <DetailField label="Address" value={deposit.address} copyable />
              </div>
            </div>

            {/* TXID Section */}
            {deposit.txid && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Transaction Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <DetailField label="TXID" value={deposit.txid} copyable />
                  {deposit.confirmations && (
                    <DetailField
                      label="Confirmations"
                      value={deposit.confirmations}
                    />
                  )}
                  {deposit.block_number && (
                    <DetailField
                      label="Block Number"
                      value={deposit.block_number}
                    />
                  )}
                  {deposit.transfer_type && (
                    <DetailField
                      label="Transfer Type"
                      value={deposit.transfer_type}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Additional Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <DetailField
                  label="Created At"
                  value={new Date(deposit.created_at).toLocaleString()}
                />
                <DetailField
                  label="Updated At"
                  value={new Date(deposit.updated_at).toLocaleString()}
                />
                {deposit.completed_at && (
                  <DetailField
                    label="Completed At"
                    value={new Date(deposit.completed_at).toLocaleString()}
                  />
                )}
                {deposit.warning && (
                  <DetailField label="Warning" value={deposit.warning} />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DepositDetails;
