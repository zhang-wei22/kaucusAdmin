import { AlertCircle } from "lucide-react";

interface InvestmentProfileErrorProps {
  error: string;
}

/**
 * Error state component for investment profile section
 * Displays error message when data fetch fails
 */
export const InvestmentProfileError: React.FC<InvestmentProfileErrorProps> = ({
  error,
}) => (
  <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-200/30 dark:bg-amber-950/20">
    <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
      <AlertCircle className="w-5 h-5 text-amber-600" />
      No Investment Profile Data Available
    </h3>
    <p className="text-sm text-muted-foreground">{error}</p>
  </div>
);
