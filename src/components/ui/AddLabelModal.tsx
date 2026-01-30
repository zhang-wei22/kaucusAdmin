"use client";

import React, { useState, useMemo } from "react";
import { ADD_USER_LABEL } from "@/entities/user/api/userApi";
import type { Label } from "@/entities/user/lib/user.types";
import Notification from "@/components/ui/Notification";

interface AddLabelModalProps {
  onClose: () => void;
  onLabelAdded: (label: Label) => void;
  userUid: string;
  existingLabels: Label[];
}

// Mock available label keys until API endpoint is provided
const AVAILABLE_LABEL_KEYS = ["email", "kyc", "profile", "phone", "address"];

// Mock available label values until API endpoint is provided
const AVAILABLE_LABEL_VALUES = ["pending", "verified"];

const AddLabelModal: React.FC<AddLabelModalProps> = ({
  onClose,
  onLabelAdded,
  userUid,
  existingLabels,
}) => {
  const [step, setStep] = useState<"select-key" | "select-value">("select-key");
  const [selectedKey, setSelectedKey] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Filter out already applied labels
  const availableKeys = useMemo(() => {
    const appliedKeys = existingLabels.map((label) => label.key);
    return AVAILABLE_LABEL_KEYS.filter((key) => !appliedKeys.includes(key));
  }, [existingLabels]);

  const handleKeySelect = (key: string) => {
    setSelectedKey(key);
    setStep("select-value");
  };

  const handleValueSelect = async (value: string) => {
    setIsLoading(true);

    try {
      const newLabel = await ADD_USER_LABEL(userUid, selectedKey, value);

      if (newLabel) {
        setNotification({
          message: `Label ${selectedKey}:${value} added successfully`,
          type: "success",
        });

        // Call the callback to update parent state
        onLabelAdded(newLabel);

        setTimeout(onClose, 800);
      } else {
        setNotification({
          message: "Failed to add label",
          type: "error",
        });
      }
    } catch (error: any) {
      setNotification({
        message:
          error.response?.data?.message || "Failed to add label",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackClick = () => {
    setStep("select-key");
    setSelectedKey("");
   };

  return (
    <div className="bg-white w-full max-w-[500px] p-6 rounded-xl shadow-xl relative">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 text-gray-500 hover:text-black"
      >
        ✕
      </button>

      {/* Notification */}
      {notification && (
        <div className="mb-4">
          <Notification 
            message={notification.message} 
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        </div>
      )}

      {step === "select-key" && (
        <>
          <h2 className="text-xl font-semibold mb-4">Add Label</h2>
          <p className="text-sm text-gray-600 mb-6">Select a label type to add</p>

          <div className="space-y-3">
            {availableKeys.length > 0 ? (
              availableKeys.map((key) => (
                <button
                  key={key}
                  onClick={() => handleKeySelect(key)}
                  className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <p className="font-medium text-gray-900 capitalize">{key}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Verification status for {key}
                  </p>
                </button>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-8">
                All available labels have been applied
              </p>
            )}
          </div>
        </>
      )}

      {step === "select-value" && (
        <>
          <div className="flex items-center gap-2 mb-6">
            <button
              onClick={handleBackClick}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
            >
              ← Back
            </button>
            <h2 className="text-xl font-semibold">
              Set {selectedKey} status
            </h2>
          </div>
          <p className="text-sm text-gray-600 mb-6">
            Select the verification status for {selectedKey}
          </p>

          <div className="space-y-3">
            {AVAILABLE_LABEL_VALUES.map((value) => (
              <button
                key={value}
                onClick={() => handleValueSelect(value)}
                disabled={isLoading}
                className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed capitalize"
              >
                <p className="font-medium text-gray-900">{value}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Mark {selectedKey} as {value}
                </p>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AddLabelModal;
