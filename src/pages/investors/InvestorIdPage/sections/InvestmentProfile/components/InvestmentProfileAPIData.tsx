import React, { useState, useEffect } from "react";
import { InvestmentProfileResponse } from "@/features/investorId/investmentProfile/lib/InvestmentProfile.types";
import { PreferencesResponse } from "@/features/investors/lib/investors.types";
import {
  GET_ADMIN_PREFERENCES,
  CREATE_PREFERENCE_OPTION,
  UPDATE_PREFERENCE_OPTION,
  DELETE_PREFERENCE_OPTION,
} from "@/features/investors/lib/preferencesApi";
import { ExperienceLevel } from "./ExperienceLevel";
import { RiskTolerance } from "./RiskTolerance";
import { MaximumExposure } from "./MaximumExposure";
import { PreferenceCategorySection } from "./PreferenceCategorySection";
import { Shimmer } from "@/components/ui/shimmer";
import { ConfirmationModal } from "@/components/ui/confirmation-modal";
import { Target, PieChart, Layers, TrendingUp, Globe, Tag } from "lucide-react";

interface InvestmentProfileAPIDataProps {
  data: InvestmentProfileResponse;
  expandedSection: string | null;
  onToggleSection: (section: string) => void;
}

const categoryIconMap: Record<
  string,
  { icon: React.ReactNode; colorClass: string }
> = {
  "Investment Objectives": {
    icon: <Target className="w-5 h-5" />,
    colorClass: "text-primary",
  },
  "Preferred Asset Classes": {
    icon: <PieChart className="w-5 h-5" />,
    colorClass: "text-blue-500",
  },
  "Investment Strategy": {
    icon: <Layers className="w-5 h-5" />,
    colorClass: "text-purple-500",
  },
  "Sector Preferences": {
    icon: <TrendingUp className="w-5 h-5" />,
    colorClass: "text-teal-500",
  },
  "Geographic Preferences": {
    icon: <Globe className="w-5 h-5" />,
    colorClass: "text-cyan-500",
  },
};

export const InvestmentProfileAPIData: React.FC<
  InvestmentProfileAPIDataProps
> = ({ data, expandedSection, onToggleSection }) => {
  const [preferences, setPreferences] = useState<PreferencesResponse | null>(
    null,
  );
  const [prefsLoading, setPrefsLoading] = useState(true);
  const [prefsError, setPrefsError] = useState<string | null>(null);

  // Badge management state
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [newOptionValue, setNewOptionValue] = useState("");
  const [editingOption, setEditingOption] = useState<{
    categoryName: string;
    optionId: number;
  } | null>(null);
  const [editValue, setEditValue] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    categoryName: string;
    optionId: number;
    optionName: string;
  } | null>(null);

  const fetchPreferences = async (showLoader = true) => {
    if (showLoader) setPrefsLoading(true);
    setPrefsError(null);
    const result = await GET_ADMIN_PREFERENCES();
    if (result) {
      setPreferences(result);
    } else {
      setPrefsError("Failed to load preferences");
    }
    if (showLoader) setPrefsLoading(false);
  };

  useEffect(() => {
    (async () => {
      await fetchPreferences();
    })();
  }, []);

  const handleAddOption = async (categoryId: number) => {
    if (!newOptionValue.trim()) return;
    setActionLoading(true);
    const success = await CREATE_PREFERENCE_OPTION({
      category_id: categoryId,
      name: newOptionValue.trim(),
    });
    if (success) {
      await fetchPreferences(false);
      setNewOptionValue("");
      setAddingTo(null);
    } else {
      setPrefsError("Failed to add option");
    }
    setActionLoading(false);
  };

  const handleUpdateOption = async (optionId: number, currentName: string) => {
    if (!editValue.trim()) return;
    if (editValue.trim() === currentName) {
      setEditingOption(null);
      return;
    }
    setActionLoading(true);
    const success = await UPDATE_PREFERENCE_OPTION(String(optionId), {
      name: editValue.trim(),
    });
    if (success) {
      await fetchPreferences(false);
      setEditingOption(null);
      setEditValue("");
    } else {
      setPrefsError("Failed to update option");
    }
    setActionLoading(false);
  };

  const handleDeleteOption = async () => {
    if (!deleteConfirm) return;
    setActionLoading(true);
    const success = await DELETE_PREFERENCE_OPTION(
      String(deleteConfirm.optionId),
    );
    if (success) {
      await fetchPreferences(false);
      setDeleteConfirm(null);
    } else {
      setPrefsError("Failed to delete option");
    }
    setActionLoading(false);
  };

  return (
    <>
      <ExperienceLevel data={data} />
      <RiskTolerance data={data} />

      {prefsError && (
        <div className="p-3 rounded-lg bg-red-50/50 border border-red-200/30 text-red-700 text-sm">
          {prefsError}
        </div>
      )}

      {/* Dynamic preference sections from API */}
      {prefsLoading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, idx) => (
            <Shimmer key={idx} className="h-12 w-full rounded-lg" />
          ))}
        </div>
      ) : (
        preferences?.map((category, idx) => {
          const sectionKey = `section-${idx}`;
          const config = categoryIconMap[category.name] || {
            icon: <Tag className="w-5 h-5" />,
            colorClass: "text-primary",
          };
          return (
            <PreferenceCategorySection
              key={category.id}
              sectionKey={sectionKey}
              title={category.name}
              icon={config.icon}
              colorClass={config.colorClass}
              options={category.options}
              expanded={expandedSection === sectionKey}
              onToggle={() => onToggleSection(sectionKey)}
              isAddingHere={addingTo === category.name}
              newOptionValue={newOptionValue}
              onNewOptionChange={setNewOptionValue}
              onStartAdding={() => {
                setAddingTo(category.name);
                setNewOptionValue("");
              }}
              onCancelAdding={() => {
                setAddingTo(null);
                setNewOptionValue("");
              }}
              onSubmitAdd={() => handleAddOption(category.id)}
              editingOption={
                editingOption?.categoryName === category.name
                  ? editingOption
                  : null
              }
              editValue={editValue}
              onEditValueChange={setEditValue}
              onStartEditing={(optionId: number, optionName: string) => {
                setEditingOption({ categoryName: category.name, optionId });
                setEditValue(optionName);
              }}
              onCancelEditing={() => setEditingOption(null)}
              onSubmitEdit={handleUpdateOption}
              onDeleteOption={(optionId: number, optionName: string) =>
                setDeleteConfirm({
                  categoryName: category.name,
                  optionId,
                  optionName,
                })
              }
              actionLoading={actionLoading}
            />
          );
        })
      )}

      <MaximumExposure data={data} />

      <ConfirmationModal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={handleDeleteOption}
        title="Delete Option"
        message={`Are you sure you want to delete "${deleteConfirm?.optionName}" from ${deleteConfirm?.categoryName}?`}
        type="delete"
        confirmText="Delete"
        isLoading={actionLoading}
      />
    </>
  );
};
