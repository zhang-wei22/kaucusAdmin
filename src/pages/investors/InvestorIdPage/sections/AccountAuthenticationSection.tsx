import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Account } from "../types";
import {
  Lock,
  LogIn,
  Shield,
  Calendar,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface AccountAuthenticationSectionProps {
  account: Account;
}

export const AccountAuthenticationSection: React.FC<
  AccountAuthenticationSectionProps
> = ({ account }) => {
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);

  const getAccountStatusColor = (
    status: string,
  ): "success" | "warning" | "destructive" | "primary" | "muted" | "info" => {
    const colors: Record<
      string,
      "success" | "warning" | "destructive" | "primary" | "muted" | "info"
    > = {
      active: "success",
      suspended: "warning",
      frozen: "destructive",
      inactive: "muted",
    };
    return colors[status] || "muted";
  };

  return (
    <Card className="border-l-4 border-l-green-500">
      <CardHeader className="pb-3">
        <CardTitle>Account & Authentication</CardTitle>
        <CardDescription>Security and access information</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Account Status Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Account Status */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Account Status
              </span>
            </div>
            <StatusBadge variant={getAccountStatusColor(account.status)}>
              {account.status.charAt(0).toUpperCase() + account.status.slice(1)}
            </StatusBadge>
          </div>

          {/* Last Login */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <LogIn className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Last Login
              </span>
            </div>
            <p className="text-base font-semibold text-foreground">
              {new Date(account.lastLogin).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(account.lastLogin).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          {/* Two-Factor Authentication */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                2FA Status
              </span>
            </div>
            <StatusBadge
              variant={account.twoFactorEnabled ? "success" : "muted"}
            >
              {account.twoFactorEnabled ? "Enabled" : "Disabled"}
            </StatusBadge>
          </div>
        </div>

        {/* Dates Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Account Created Date */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Account Created
              </span>
            </div>
            <p className="text-base font-semibold text-foreground">
              {new Date(account.accountCreatedDate).toLocaleDateString(
                "en-US",
                {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                },
              )}
            </p>
          </div>

          {/* Account Updated Date */}
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Last Updated
              </span>
            </div>
            <p className="text-base font-semibold text-foreground">
              {new Date(account.accountUpdatedDate).toLocaleDateString(
                "en-US",
                {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                },
              )}
            </p>
          </div>
        </div>

        {/* Login History */}
        <div className="border-t border-border pt-6">
          <button
            onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
            className="flex items-center justify-between w-full p-4 rounded-lg bg-muted/50 border border-border hover:bg-muted/70 transition-colors"
          >
            <div className="flex items-center gap-2">
              <LogIn className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold text-foreground">
                Login History
              </span>
              <span className="text-xs text-muted-foreground ml-2">
                ({account.loginHistory.length} recent)
              </span>
            </div>
            {isHistoryExpanded ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
          </button>

          {isHistoryExpanded && (
            <div className="mt-4 space-y-3">
              {account.loginHistory.map((login, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg bg-muted/30 border border-border/50 text-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">
                        {login.date} at {login.time.split(" ")[0]}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 space-y-1">
                        <p>📍 {login.location}</p>
                        <p>🖥️ {login.deviceType}</p>
                        <p>🔗 IP: {login.ipAddress}</p>
                      </div>
                    </div>
                    {index === 0 && (
                      <span className="px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800 border border-green-300">
                        Latest
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
