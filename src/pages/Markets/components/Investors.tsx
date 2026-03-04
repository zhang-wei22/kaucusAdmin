import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InvestorsResponse } from "@/features/secondaryMarket/lib/secondaryMarket.types";
import { Mail, User, Shield, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface InvestorsComponentProps {
  investors: InvestorsResponse;
  symbol: string
}

export const InvestorsComponent: React.FC<InvestorsComponentProps> = ({
  investors,
  symbol,
}) => {
  const navigate = useNavigate()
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
              {investors.data.map((investor) => (
                <tr
                  key={investor.id}
                  className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/markets/secondary/${symbol}/investors/${investor.uid}`)}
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
                          : getStateColor(investor.state) === "text-destructive"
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
      </CardContent>
    </Card>
  );
};
