import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RecentActivity } from "@/features/secondaryMarket/lib/secondaryMarket.types";
import {
  User,
  TrendingUp,
  DollarSign,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface RecentActivityProps {
  activities: RecentActivity[];
}

const getActivityIcon = (iconType: string) => {
  switch (iconType) {
    case "user":
      return <User size={20} className="text-primary" />;
    case "trade":
      return <TrendingUp size={20} className="text-success" />;
    case "deposit":
      return <DollarSign size={20} className="text-info" />;
    case "alert":
      return <AlertCircle size={20} className="text-warning" />;
    case "verify":
      return <CheckCircle size={20} className="text-success" />;
    default:
      return <AlertCircle size={20} className="text-muted-foreground" />;
  }
};

export const RecentActivityComponent: React.FC<RecentActivityProps> = ({
  activities,
}) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-base">Recent Activity</CardTitle>
        {/* <button className="text-sm font-semibold text-primary hover:underline">
          View All
        </button> */}
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="px-6 py-4 flex items-start gap-4 hover:bg-muted/30 transition-colors"
            >
              {/* Icon */}
              <div className="flex-shrink-0 mt-1">
                {getActivityIcon(activity.icon)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">
                  {activity.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1 truncate">
                  {activity.description}
                </p>
              </div>

              {/* Time */}
              <div className="flex-shrink-0">
                <p className="text-xs text-muted-foreground whitespace-nowrap">
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
