import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Permissions } from "../types";
import { Lock, Key, User, CheckCircle } from "lucide-react";

interface PermissionsAccessSectionProps {
  permissions: Permissions;
}

export const PermissionsAccessSection: React.FC<
  PermissionsAccessSectionProps
> = ({ permissions }) => {
  return (
    <Card className="border-l-4 border-l-violet-500">
      <CardHeader className="pb-3">
        <CardTitle>Permissions & Access Control</CardTitle>
        <CardDescription>
          Role-based access and authorization settings
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Role & Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-violet-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Role
              </span>
            </div>
            <p className="text-lg font-semibold text-foreground">
              {permissions.role}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-5 h-5 text-violet-500" />
              <span className="text-sm font-medium text-muted-foreground">
                Delegation Status
              </span>
            </div>
            <p className="text-lg font-semibold text-foreground">
              {permissions.delegationStatus}
            </p>
          </div>
        </div>

        {/* API Access */}
        <div className="p-4 rounded-lg bg-violet-50/50 border border-violet-200/30 dark:bg-violet-950/20">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Key className="w-5 h-5 text-violet-600 dark:text-violet-400" />
              API Access
            </h3>
            {permissions.apiAccess ? (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                Enabled
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">
                Disabled
              </span>
            )}
          </div>
          {permissions.apiKey && (
            <div className="p-3 rounded-lg bg-white/50 dark:bg-black/20 font-mono text-sm text-foreground break-all">
              {permissions.apiKey}
            </div>
          )}
        </div>

        {/* Advisor/Manager */}
        {permissions.advisorManager && (
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Portfolio Manager/Advisor
            </p>
            <p className="text-lg font-semibold text-foreground">
              {permissions.advisorManager}
            </p>
          </div>
        )}

        {/* Power of Attorney */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Power of Attorney
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Legal authorization for third-party management
              </p>
            </div>
            {permissions.powerOfAttorney ? (
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
            ) : (
              <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex-shrink-0" />
            )}
          </div>
        </div>

        {/* Granted Permissions */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">
            Granted Permissions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {permissions.grantedPermissions.map((perm, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-green-50/50 border border-green-200/30 dark:bg-green-950/20 flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                <span className="text-sm font-medium text-foreground capitalize">
                  {perm.replace("_", " ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
