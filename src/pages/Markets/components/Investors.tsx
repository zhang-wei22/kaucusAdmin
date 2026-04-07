import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Mail,
  User,
  Shield,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { InvestorListResponse } from "@/features/investors/lib/investors.types";

interface InvestorsComponentProps {
  investors: InvestorListResponse;
  symbol: string;
  marketType?: "primary" | "secondary" | "private";
  onPageChange?: (page: number) => void;
}

export const InvestorsComponent: React.FC<InvestorsComponentProps> = ({
  investors,
  symbol,
  marketType = "primary",
  onPageChange,
}) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(investors.page || 1);
  const getGroupBadgeColor = (group: string) => {
    if (group.includes("vip"))
      return "bg-purple/10 text-purple border border-purple/30";
    return "bg-primary/10 text-primary border border-primary/30";
  };

  const getStateColor = (state: string) => {
    if (state === "active") return "text-success";
    if (state === "inactive") return "text-destructive";
    return "text-muted-foreground";
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Active Investors</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">
              {investors.total} investors currently holding this security
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground">
              {investors.total}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {investors.investors.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Users size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No Investors Yet
            </h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              There are currently no investors holding this security. Investors
              will appear here once they start investing.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                    Username
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                    Email
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                    Group
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                    Level
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">
                    Joined
                  </th>
                </tr>
              </thead>
              <tbody>
                {investors.investors.map((investor) => (
                  <tr
                    key={investor.id}
                    className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() =>
                      navigate(
                        `/markets/${marketType}/${symbol}/investor/${investor.id}`,
                      )
                    }
                  >
                    {/* Username */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <User size={16} className="text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold text-foreground text-sm">
                            {investor.username.Valid
                              ? investor.username.String
                              : "Anonymous"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {investor.uid}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail size={14} />
                        {investor.email}
                      </div>
                    </td>

                    {/* Group */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getGroupBadgeColor(
                          investor.group,
                        )}`}
                      >
                        {investor.group.toUpperCase()}
                      </span>
                    </td>

                    {/* Level */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Shield size={14} className="text-primary" />
                        <span className="text-sm font-medium text-foreground">
                          Level {investor.level}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-4 px-6">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          getStateColor(investor.state) === "text-success"
                            ? "bg-success/10 text-success"
                            : getStateColor(investor.state) ===
                                "text-destructive"
                              ? "bg-destructive/10 text-destructive"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {investor.state}
                      </span>
                    </td>

                    {/* Joined Date */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar size={14} />
                        {new Date(investor.created_at).toLocaleDateString()}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>

      {/* Pagination - Only show if there are investors */}
      {investors.investors.length > 0 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/30">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {Math.ceil(investors.total / investors.limit)}{" "}
            ({investors.total} total investors)
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const newPage = Math.max(1, currentPage - 1);
                setCurrentPage(newPage);
                onPageChange?.(newPage);
              }}
              disabled={currentPage === 1}
              className="p-2 hover:bg-muted rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => {
                const totalPages = Math.ceil(investors.total / investors.limit);
                const newPage = Math.min(totalPages, currentPage + 1);
                setCurrentPage(newPage);
                onPageChange?.(newPage);
              }}
              disabled={
                currentPage >= Math.ceil(investors.total / investors.limit)
              }
              className="p-2 hover:bg-muted rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </Card>
  );
};
