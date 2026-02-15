import { cn } from "@/lib/utils";

type BadgeVariant =
  | "success"
  | "warning"
  | "destructive"
  | "primary"
  | "muted"
  | "info";

interface StatusBadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-[hsl(142,76%,36%,0.1)] text-[hsl(142,76%,36%)]",
  warning: "bg-[hsl(38,92%,50%,0.1)] text-[hsl(38,92%,40%)]",
  destructive: "bg-[hsl(0,72%,51%,0.1)] text-[hsl(0,72%,51%)]",
  primary: "bg-accent text-accent-foreground",
  muted: "bg-muted text-muted-foreground",
  info: "bg-[hsl(217,91%,60%,0.1)] text-[hsl(217,91%,50%)]",
};

const dotStyles: Record<BadgeVariant, string> = {
  success: "bg-[hsl(142,76%,36%)]",
  warning: "bg-[hsl(38,92%,50%)]",
  destructive: "bg-[hsl(0,72%,51%)]",
  primary: "bg-primary",
  muted: "bg-muted-foreground",
  info: "bg-[hsl(217,91%,60%)]",
};

export function StatusBadge({
  variant,
  children,
  className,
  dot = false,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
        variantStyles[variant],
        className,
      )}
    >
      {dot && (
        <span className={cn("w-1.5 h-1.5 rounded-full", dotStyles[variant])} />
      )}
      {children}
    </span>
  );
}

// Utility function to get badge variant from status
export function getStatusVariant(status: string): BadgeVariant {
  const statusMap: Record<string, BadgeVariant> = {
    active: "success",
    approved: "success",
    verified: "success",
    healthy: "success",
    pending: "warning",
    under_review: "warning",
    degraded: "warning",
    suspended: "destructive",
    rejected: "destructive",
    expired: "destructive",
    critical: "destructive",
    inactive: "muted",
  };
  // return statusMap[status.toLowerCase()] || "muted";
  return statusMap[status] || "muted";
}

export function getLicenseStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    approved: "Approved",
    pending: "Pending",
    under_review: "Under Review",
    rejected: "Rejected",
    suspended: "Suspended",
    expired: "Expired",
  };
  return labels[status] || status;
}

export function getParticipantTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    broker: "Broker",
    issuing_house: "Issuing House",
    dealer: "Dealer",
    market_maker: "Market Maker",
  };
  return labels[type] || type;
}
