import { Database } from "lucide-react";

/**
 * Component displayed when no investment profile data is available
 */
export const EmptyState: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-12 px-4">
    <Database className="w-12 h-12 text-muted-foreground mb-4" />
    <h3 className="text-lg font-semibold text-foreground mb-2">
      No Investment Profile Data
    </h3>
    <p className="text-sm text-muted-foreground text-center max-w-sm">
      Investment profile information will appear here once it has been added to
      the system.
    </p>
  </div>
);
