import React, { useEffect, useRef, useState } from "react";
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
import {
  ACCOUNT_AUTHENTICATION,
  AccountAuthenticationApiResponse,
} from "@/features/investorId/investmentProfile/lib/InvestmentProfileApi";

interface AccountAuthenticationSectionProps {
  memberId?: number;
  account?: Account;
}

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

const formatDate = (value?: string): string => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const AccountAuthenticationSection: React.FC<
  AccountAuthenticationSectionProps
> = ({ memberId, account }) => {
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [authData, setAuthData] = useState<AccountAuthenticationApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!memberId || fetchedRef.current) return;

    const node = sectionRef.current;
    if (!node) return;

    let mounted = true;
    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting && !fetchedRef.current && mounted) {
          fetchedRef.current = true;
          setLoading(true);
          setError(null);

          try {
            const data = await ACCOUNT_AUTHENTICATION(memberId);
            if (mounted) {
              if (data) {
                setAuthData(data);
              } else {
                setError("No account authentication data found");
              }
            }
          } catch (e) {
            if (mounted) {
              setError("Failed to fetch account authentication data");
            }
            console.error(e);
          } finally {
            if (mounted) {
              setLoading(false);
            }
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(node);

    return () => {
      mounted = false;
      observer.unobserve(node);
    };
  }, [memberId]);

  const status = authData?.activation_status ?? account?.status ?? "inactive";
  const lastLogin = authData?.last_login ?? account?.lastLogin;
  const accountCreated = authData?.account_created ?? account?.accountCreatedDate;
  const accountUpdated = authData?.last_updated ?? account?.accountUpdatedDate;
  const loginHistory = account?.loginHistory ?? [];

  return (
    <Card ref={sectionRef} className="border-l-4 border-l-green-500">
      <CardHeader className="pb-3">
        <CardTitle>Account & Authentication</CardTitle>
        <CardDescription>Security and access information</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {loading && (
          <p className="text-sm text-muted-foreground">Loading account authentication...</p>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Account Status
              </span>
            </div>
            <StatusBadge variant={getAccountStatusColor(status)}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </StatusBadge>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <LogIn className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                Last Login
              </span>
            </div>
            <p className="text-base font-semibold text-foreground">
              {formatDate(lastLogin)}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                2FA Status
              </span>
            </div>
            <p className="text-base font-semibold text-foreground">-</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Account Created
              </span>
            </div>
            <p className="text-base font-semibold text-foreground">
              {formatDate(accountCreated)}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Last Updated
              </span>
            </div>
            <p className="text-base font-semibold text-foreground">
              {formatDate(accountUpdated)}
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <button
            onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
            className="flex items-center justify-between w-full p-4 rounded-lg bg-muted/50 border border-border hover:bg-muted/70 transition-colors"
          >
            <div className="flex items-center gap-2">
              <LogIn className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold text-foreground">Login History</span>
              <span className="text-xs text-muted-foreground ml-2">
                ({loginHistory.length} recent)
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
              {loginHistory.map((login, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg bg-muted/30 border border-border/50 text-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">
                        {formatDate(login.date)} at {login.time.split(" ")[0]}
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
