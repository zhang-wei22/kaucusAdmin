import React from "react";
import { Shimmer } from "@/components/ui/shimmer";

export const ContactCommunicationLoading: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-lg bg-muted/50 border border-border"
          >
            <div className="space-y-3">
              <Shimmer className="h-4 w-32" />
              <Shimmer className="h-6 w-48" />
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
        <Shimmer className="h-4 w-32" />
        <Shimmer className="h-6 w-64" />
        <Shimmer className="h-4 w-48" />
      </div>
    </div>
  );
};
