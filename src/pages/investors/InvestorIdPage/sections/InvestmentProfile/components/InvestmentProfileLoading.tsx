import { Shimmer } from "@/components/ui/shimmer";

/**
 * Skeleton loading state for investment profile section
 * Shows shimmer effect while data is being fetched
 */
export const InvestmentProfileLoading: React.FC = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
        <Shimmer className="h-4 w-24" />
        <Shimmer className="h-6 w-32" />
      </div>
      <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
        <Shimmer className="h-4 w-24" />
        <Shimmer className="h-6 w-48" />
      </div>
    </div>
    <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
      <Shimmer className="h-4 w-32" />
      <Shimmer className="h-6 w-64" />
    </div>
  </div>
);
