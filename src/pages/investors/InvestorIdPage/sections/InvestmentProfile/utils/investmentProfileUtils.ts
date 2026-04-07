/**
 * Utility functions for investment profile component
 */

export const getExperienceLevelColor = (level: string): string => {
  const colors: Record<string, string> = {
    beginner:
      "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900 dark:text-blue-100 dark:border-blue-700",
    intermediate:
      "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900 dark:text-yellow-100 dark:border-yellow-700",
    advanced:
      "bg-green-100 text-green-800 border-green-300 dark:bg-green-900 dark:text-green-100 dark:border-green-700",
  };
  return colors[level.toLowerCase()] || colors.beginner;
};

export const formatCurrency = (amount?: number): string => {
  if (!amount) return "0";
  return amount.toLocaleString();
};
