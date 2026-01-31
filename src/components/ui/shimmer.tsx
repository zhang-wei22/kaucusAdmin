import { cn } from "@/lib/utils";

interface ShimmerProps {
  className?: string;
}

export function Shimmer({ className }: ShimmerProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%] rounded",
        className
      )}
    />
  );
}

export function ShimmerLine({ className }: ShimmerProps) {
  return <Shimmer className={cn("h-4 w-full", className)} />;
}

export function ShimmerCircle({ className }: ShimmerProps) {
  return <Shimmer className={cn("h-10 w-10 rounded-full", className)} />;
}

export function ShimmerCard({ className }: ShimmerProps) {
  return (
    <div className={cn("p-4 border border-border rounded-lg space-y-3", className)}>
      <Shimmer className="h-4 w-1/3" />
      <Shimmer className="h-8 w-1/2" />
    </div>
  );
}

export function ShimmerTableRow() {
  return (
    <tr className="border-b border-border">
      <td className="py-4 px-4"><Shimmer className="h-4 w-24" /></td>
      <td className="py-4 px-4"><Shimmer className="h-4 w-20" /></td>
      <td className="py-4 px-4"><Shimmer className="h-4 w-32" /></td>
      <td className="py-4 px-4"><Shimmer className="h-4 w-16" /></td>
      <td className="py-4 px-4"><Shimmer className="h-6 w-16 rounded-full" /></td>
    </tr>
  );
}

export function ShimmerTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border">
        <Shimmer className="h-6 w-32" />
      </div>
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="py-3 px-4"><Shimmer className="h-3 w-20" /></th>
            <th className="py-3 px-4"><Shimmer className="h-3 w-16" /></th>
            <th className="py-3 px-4"><Shimmer className="h-3 w-24" /></th>
            <th className="py-3 px-4"><Shimmer className="h-3 w-14" /></th>
            <th className="py-3 px-4"><Shimmer className="h-3 w-16" /></th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <ShimmerTableRow key={i} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ShimmerStats({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <ShimmerCard key={i} />
      ))}
    </div>
  );
}

export function ShimmerPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto animate-in fade-in duration-300">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        <Shimmer className="h-4 w-20" />
        <Shimmer className="h-4 w-4" />
        <Shimmer className="h-4 w-32" />
      </div>

      {/* Header */}
      <div className="space-y-2">
        <Shimmer className="h-8 w-64" />
        <Shimmer className="h-4 w-96" />
      </div>

      {/* Stats */}
      <ShimmerStats />

      {/* Table */}
      <ShimmerTable />
    </div>
  );
}

export function ShimmerList({ items = 4 }: { items?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
          <ShimmerCircle />
          <div className="flex-1 space-y-2">
            <Shimmer className="h-4 w-1/3" />
            <Shimmer className="h-3 w-1/2" />
          </div>
          <Shimmer className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}
