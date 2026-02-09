import {
  Globe,
  DollarSign,
  Settings,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import { PlatformConfigResponse } from "@/features/platformConfig/platformConfig.types";

interface ConfigTabProps {
  platformConfig: PlatformConfigResponse["data"] | null;
}

export function ConfigTab({ platformConfig }: ConfigTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Globe size={20} />
            Platform Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">
              Configuration Date
            </span>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-muted-foreground" />
              <span className="font-medium">
                {platformConfig?.platform_configuration
                  ? new Date(
                      platformConfig.platform_configuration.configuration_date,
                    ).toLocaleDateString()
                  : "N/A"}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Amount Paid</span>
            <span className="font-medium text-success">
              {platformConfig?.platform_configuration?.amount_paid
                ? `$${Number(platformConfig.platform_configuration.amount_paid).toLocaleString()}`
                : "N/A"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Subdomain</span>
            <span className="font-mono text-sm">
              {platformConfig?.platform_configuration?.subdomain || "N/A"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted-foreground">Full URL</span>
            <a
              href={platformConfig?.platform_configuration?.full_url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
            >
              {platformConfig?.platform_configuration?.full_url || "N/A"}
              <ExternalLink size={12} />
            </a>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted-foreground">Broker Name</span>
            <span className="font-medium">
              {platformConfig?.platform_configuration?.broker_name || "N/A"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted-foreground">Status</span>
            <StatusBadge
              variant={getStatusVariant(
                platformConfig?.platform_configuration?.status || "inactive",
              )}
              dot
            >
              {platformConfig?.platform_configuration?.status || "N/A"}
            </StatusBadge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <DollarSign size={20} />
            Fee Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Trading Fee</span>
            <span className="font-medium text-foreground">
              {platformConfig?.fee_configuration?.trading_fee || "N/A"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Maker Fee</span>
            <span className="font-medium text-foreground">
              {platformConfig?.fee_configuration?.maker_fee || "N/A"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Taker Fee</span>
            <span className="font-medium text-foreground">
              {platformConfig?.fee_configuration?.taker_fee || "N/A"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">
              Withdrawal Fee
            </span>
            <span className="font-medium text-foreground">
              {platformConfig?.fee_configuration?.withdrawal_fee || "N/A"}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted-foreground">Deposit Fee</span>
            <span className="font-medium text-foreground">
              {platformConfig?.fee_configuration?.deposit_fee || "N/A"}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Platform Preview */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Settings size={20} />
            Platform Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border border-border rounded-xl overflow-hidden bg-muted/50">
            <div className="p-3 bg-muted border-b border-border flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/50" />
                <div className="w-3 h-3 rounded-full bg-warning/50" />
                <div className="w-3 h-3 rounded-full bg-success/50" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 bg-background rounded text-xs font-mono text-muted-foreground">
                  {platformConfig?.platform_configuration?.full_url || "N/A"}
                </div>
              </div>
            </div>
            <div className="aspect-video bg-card flex items-center justify-center">
              {platformConfig?.platform_configuration?.full_url ? (
                <iframe
                  src={platformConfig.platform_configuration.full_url}
                  className="w-full h-full"
                  title="Platform Preview"
                  sandbox="allow-scripts allow-same-origin"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <p className="text-muted-foreground">
                  No platform URL available
                </p>
              )}
            </div>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-3">
            Live preview of the broker's deployed trading platform
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
