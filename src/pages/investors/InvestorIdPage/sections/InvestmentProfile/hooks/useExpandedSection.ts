import { useState } from "react";

export interface UseExpandedSectionReturn {
  expandedSection: string | null;
  toggleSection: (section: string) => void;
}

/**
 * Custom hook to manage expanded/collapsed state of collapsible sections
 *
 * @param defaultSection - Initial expanded section (default: "objectives")
 * @returns Object with expandedSection state and toggleSection function
 */
export const useExpandedSection = (
  defaultSection: string = "objectives",
): UseExpandedSectionReturn => {
  const [expandedSection, setExpandedSection] = useState<string | null>(
    defaultSection,
  );

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return {
    expandedSection,
    toggleSection,
  };
};
