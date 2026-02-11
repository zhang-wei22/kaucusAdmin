import { X, ArrowLeft, Server, Package } from "lucide-react";
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Notification from "@/components/ui/Notification";
import type {
  Service,
  ServicePlan,
} from "@/features/servicePlans/lib/servicePlans.types";
import { LIST_SERVICES } from "@/features/services/lib/servicesApi";
import {
  LIST_SERVICE_PLANS,
  SUBSCRIBE_TO_SERVICE,
} from "@/features/servicePlans/lib/servicePlansApi";

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyId?: string;
}

interface NotificationState {
  message: string;
  type: "success" | "error";
  id: number;
}

export default function ServiceModal({
  isOpen,
  onClose,
  companyId,
}: ServiceModalProps) {
  const [view, setView] = useState<"services" | "plans">("services");
  const [services, setServices] = useState<Service[]>([]);
  const [plans, setPlans] = useState<ServicePlan[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(false);
  const [subscribingPlanId, setSubscribingPlanId] = useState<string | null>(
    null,
  );
  const [notifications, setNotifications] = useState<NotificationState[]>([]);

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const addNotification = (message: string, type: "success" | "error") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { message, type, id }]);
  };

  useEffect(() => {
    if (isOpen && view === "services") {
      fetchServices();
    }
  }, [isOpen, view]);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const data = await LIST_SERVICES();
      setServices(data || []);
    } catch (error) {
      console.error("Failed to fetch services:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchServicePlans = async (serviceId: string) => {
    setLoading(true);
    try {
      const data = await LIST_SERVICE_PLANS(serviceId);
      setPlans(data || []);
    } catch (error) {
      console.error("Failed to fetch service plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setView("plans");
    fetchServicePlans(service.id);
  };

  const handleBackToServices = () => {
    setView("services");
    setSelectedService(null);
  };

  const handleSubscribe = async (plan: ServicePlan) => {
    if (!companyId || !selectedService) return;

    setSubscribingPlanId(plan.id);
    try {
      await SUBSCRIBE_TO_SERVICE(companyId, selectedService.id, plan.id);
      addNotification("Service subscribed successfully!", "success");
    } catch (error) {
      addNotification(
        "Failed to subscribe to service. Please try again.",
        "error",
      );
      console.error("Subscription error:", error);
    } finally {
      setSubscribingPlanId(null);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Notifications */}
      {notifications.map((n) => (
        <Notification
          key={n.id}
          message={n.message}
          type={n.type}
          onClose={() => removeNotification(n.id)}
        />
      ))}

      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl animate-in fade-in-0 zoom-in-95 max-h-[80vh] overflow-y-auto">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4 sticky top-0 bg-background">
            <div className="flex items-center gap-3">
              {view === "plans" && (
                <button
                  onClick={handleBackToServices}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <ArrowLeft size={20} className="text-muted-foreground" />
                </button>
              )}
              <CardTitle className="text-lg">
                {view === "services"
                  ? "Add New Service"
                  : `${selectedService?.name} - Plans`}
              </CardTitle>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <X size={20} className="text-muted-foreground" />
            </button>
          </CardHeader>

          <CardContent className="pt-6">
            {loading ? (
              <div className="flex items-center justify-center h-40">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : view === "services" ? (
              // Services Grid View
              <div className="space-y-4">
                {services.length === 0 ? (
                  <div className="text-center py-12">
                    <Server
                      className="mx-auto text-muted-foreground mb-4"
                      size={48}
                    />
                    <p className="text-muted-foreground">
                      No services available
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        onClick={() => handleServiceSelect(service)}
                        className="p-4 border border-border rounded-xl hover:border-primary/50 hover:bg-muted/50 cursor-pointer transition-all"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Server size={20} className="text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground">
                              {service.name}
                            </h4>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                              {service.description}
                            </p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs px-2 py-1 bg-muted rounded">
                                {service.code}
                              </span>
                              {service.is_active && (
                                <span className="text-xs px-2 py-1 bg-success/10 text-success rounded">
                                  Active
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              // Service Plans Grid View
              <div className="space-y-4">
                {plans.length === 0 ? (
                  <div className="text-center py-12">
                    <Package
                      className="mx-auto text-muted-foreground mb-4"
                      size={48}
                    />
                    <p className="text-muted-foreground">
                      No plans available for this service
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {plans.map((plan) => (
                      <div
                        key={plan.id}
                        className="p-4 border border-border rounded-xl hover:border-primary/50 transition-all flex flex-col"
                      >
                        <div className="flex items-start gap-3 flex-1">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Package size={20} className="text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground">
                              {plan.plan_name}
                            </h4>
                            {plan.description && (
                              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                {plan.description}
                              </p>
                            )}
                            <div className="space-y-1 text-sm text-muted-foreground">
                              <div className="flex justify-between">
                                <span>Fee:</span>
                                <span className="font-medium text-foreground">
                                  {plan.fee_amount} {plan.currency}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Billing:</span>
                                <span className="font-medium text-foreground capitalize">
                                  {plan.billing_cycle.replace("_", " ")}
                                </span>
                              </div>
                            </div>
                            {plan.is_active && (
                              <span className="inline-block mt-3 text-xs px-2 py-1 bg-success/10 text-success rounded">
                                Active
                              </span>
                            )}
                          </div>
                        </div>
                        <Button
                          onClick={() => handleSubscribe(plan)}
                          disabled={subscribingPlanId === plan.id || !companyId}
                          className="mt-4 w-full"
                        >
                          {subscribingPlanId === plan.id
                            ? "Subscribing..."
                            : "Subscribe"}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
