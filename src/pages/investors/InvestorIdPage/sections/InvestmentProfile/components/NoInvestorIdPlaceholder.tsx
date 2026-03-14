import { AlertCircle } from "lucide-react";

/**
 * Component displayed when no member ID is provided
 */
export const NoInvestorIdPlaceholder: React.FC = () => (
  <div className="p-4 rounded-lg bg-muted/50 border border-border text-center">
    <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
    <p className="text-sm text-muted-foreground">No investor ID provided</p>
  </div>
);
