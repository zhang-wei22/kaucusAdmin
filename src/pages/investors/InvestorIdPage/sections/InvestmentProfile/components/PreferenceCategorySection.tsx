import React from "react";
import { PreferenceOption } from "@/features/investors/lib/investors.types";
import {
  ChevronDown,
  ChevronUp,
  Tag,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Loader2,
} from "lucide-react";

interface PreferenceCategorySectionProps {
  sectionKey: string;
  title: string;
  icon: React.ReactNode;
  colorClass: string;
  options: PreferenceOption[];
  expanded: boolean;
  onToggle: () => void;
  isAddingHere: boolean;
  newOptionValue: string;
  onNewOptionChange: (value: string) => void;
  onStartAdding: () => void;
  onCancelAdding: () => void;
  onSubmitAdd: () => void;
  editingOption: { categoryName: string; optionId: number } | null;
  editValue: string;
  onEditValueChange: (value: string) => void;
  onStartEditing: (optionId: number, optionName: string) => void;
  onCancelEditing: () => void;
  onSubmitEdit: (optionId: number, currentName: string) => void;
  onDeleteOption: (optionId: number, optionName: string) => void;
  actionLoading: boolean;
}

export const PreferenceCategorySection: React.FC<PreferenceCategorySectionProps> = ({
  title,
  icon,
  colorClass,
  options,
  expanded,
  onToggle,
  isAddingHere,
  newOptionValue,
  onNewOptionChange,
  onStartAdding,
  onCancelAdding,
  onSubmitAdd,
  editingOption,
  editValue,
  onEditValueChange,
  onStartEditing,
  onCancelEditing,
  onSubmitEdit,
  onDeleteOption,
  actionLoading,
}) => {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between gap-3 bg-muted/30 hover:bg-muted/50 transition-colors border-b border-border"
      >
        <div className="flex items-center gap-3">
          <span className={colorClass}>{icon}</span>
          <span className="font-semibold text-foreground">{title}</span>
          <span className="text-xs text-muted-foreground">
            ({options.length})
          </span>
        </div>
        {expanded ? (
          <ChevronUp className="w-5 h-5 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        )}
      </button>
      {expanded && (
        <div className="p-4 space-y-3">
          {options.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {options.map((option) => {
                const isEditing = editingOption?.optionId === option.id;

                if (isEditing) {
                  return (
                    <div
                      key={option.id}
                      className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/5 px-2 py-1"
                    >
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => onEditValueChange(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") onSubmitEdit(option.id, option.name);
                          if (e.key === "Escape") onCancelEditing();
                        }}
                        className="bg-transparent text-sm outline-none w-28 text-foreground"
                        autoFocus
                        disabled={actionLoading}
                      />
                      <button
                        onClick={() => onSubmitEdit(option.id, option.name)}
                        disabled={actionLoading}
                        className="p-0.5 rounded hover:bg-primary/20 text-green-600 disabled:opacity-50"
                      >
                        {actionLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Check className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={onCancelEditing}
                        disabled={actionLoading}
                        className="p-0.5 rounded hover:bg-primary/20 text-muted-foreground disabled:opacity-50"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                }

                return (
                  <span
                    key={option.id}
                    className="group px-3 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 inline-flex items-center gap-1.5"
                  >
                    <Tag className="w-3 h-3" />
                    {option.name}
                    <button
                      onClick={() => onStartEditing(option.id, option.name)}
                      className="p-0.5 rounded hover:bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Edit"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => onDeleteOption(option.id, option.name)}
                      className="p-0.5 rounded hover:bg-destructive/20 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic">
              No {title.toLowerCase()} specified
            </p>
          )}

          {/* Add new option */}
          {isAddingHere ? (
            <div className="flex items-center gap-2 mt-2">
              <input
                type="text"
                value={newOptionValue}
                onChange={(e) => onNewOptionChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onSubmitAdd();
                  if (e.key === "Escape") onCancelAdding();
                }}
                placeholder={`New ${title.toLowerCase()} option...`}
                className="px-3 py-1.5 text-sm border border-input rounded-full bg-background outline-none focus:ring-2 focus:ring-ring"
                autoFocus
                disabled={actionLoading}
              />
              <button
                onClick={onSubmitAdd}
                disabled={actionLoading || !newOptionValue.trim()}
                className="p-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
              >
                {actionLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Check className="w-4 h-4" />
                )}
              </button>
              <button
                onClick={onCancelAdding}
                disabled={actionLoading}
                className="p-1.5 rounded-full border border-input hover:bg-muted transition-colors disabled:opacity-50"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ) : (
            <button
              onClick={onStartAdding}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border border-dashed border-primary/40 text-primary hover:bg-primary/5 transition-colors mt-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add option
            </button>
          )}
        </div>
      )}
    </div>
  );
};
