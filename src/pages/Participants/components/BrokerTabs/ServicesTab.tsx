import { Server } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge, getStatusVariant } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { BrokerServicePlan } from "@/features/BrokerService/brokerService.types";

interface ServicesTabProps {
  services: BrokerServicePlan[];
  onAddService?: () => void;
}

function getServiceExpirationStatus(
  servicePlan: BrokerServicePlan,
): "running" | "expired" | null {
  if (!servicePlan.expires_at) return null;

  const expirationDate = new Date(servicePlan.expires_at);
  const currentDate = new Date();

  if (currentDate > expirationDate) {
    return "expired";
  }

  if (
    servicePlan.started_at &&
    currentDate >= new Date(servicePlan.started_at)
  ) {
    return "running";
  }

  return null;
}

export function ServicesTab({ services, onAddService }: ServicesTabProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex justify-between items-center">
          <span>Service Plans ({services.length})</span>
          <Button variant="outline" onClick={onAddService}>
            Add New Service
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {services.length === 0 ? (
          <div className="text-center py-12">
            <Server className="mx-auto text-muted-foreground mb-4" size={48} />
            <p className="text-muted-foreground">No service plans found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((servicePlan) => {
              const expirationStatus = getServiceExpirationStatus(servicePlan);

              return (
                <div
                  key={servicePlan.id}
                  className="p-4 border border-border rounded-xl hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Server size={20} className="text-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge
                        variant={getStatusVariant(servicePlan.status)}
                        dot
                      >
                        {servicePlan.status}
                      </StatusBadge>
                      {expirationStatus && (
                        <StatusBadge
                          variant={
                            expirationStatus === "expired"
                              ? "destructive"
                              : "success"
                          }
                          dot
                        >
                          {expirationStatus}
                        </StatusBadge>
                      )}
                    </div>
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {servicePlan.service.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {servicePlan.service.description}
                  </p>
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Service Code:</span>
                      <span className="font-medium text-foreground capitalize">
                        {servicePlan.service.code.replace("_", " ")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Plan:</span>
                      <span className="font-medium text-foreground">
                        {servicePlan.plan.plan_name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Fee:</span>
                      <span className="font-medium text-foreground">
                        {servicePlan.plan.fee_amount}{" "}
                        {servicePlan.plan.currency}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Billing:</span>
                      <span className="font-medium text-foreground capitalize">
                        {servicePlan.plan.billing_cycle.replace("_", " ")}
                      </span>
                    </div>
                    {servicePlan.started_at && (
                      <div className="flex justify-between">
                        <span>Started:</span>
                        <span className="font-medium text-foreground">
                          {new Date(
                            servicePlan.started_at,
                          ).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    {servicePlan.expires_at && (
                      <div className="flex justify-between">
                        <span>Expires:</span>
                        <span className="font-medium text-foreground">
                          {new Date(
                            servicePlan.expires_at,
                          ).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
