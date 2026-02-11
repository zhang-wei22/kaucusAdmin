/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Plus } from "lucide-react";

import CreateServicePlanModal from "./CreateServicePlanModal";
import {
  LIST_SERVICE_PLANS,
  UPDATE_SERVICE_PLAN_STATUS,
} from "../lib/servicePlansApi";
import type { ServicePlan } from "../lib/servicePlans.types";

export default function ServicePlansPage() {
  const { id: serviceId } = useParams<{ id: string }>();
  const location = useLocation();

  const serviceName = (location.state as any)?.service?.name;

  const [plans, setPlans] = useState<ServicePlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchPlans = async () => {
    if (!serviceId) return;
    setLoading(true);
    try {
      const res = await LIST_SERVICE_PLANS(serviceId);
      setPlans(res ?? []);
    } catch (error) {
      console.error("Failed to fetch service plans", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, [serviceId]);

  const togglePlanStatus = async (plan: ServicePlan) => {
    try {
      setUpdatingId(plan.id);

      await UPDATE_SERVICE_PLAN_STATUS({
        plan_id: plan.id,
        is_active: !plan.is_active,
      });

      setPlans((prev) =>
        prev.map((p) =>
          p.id === plan.id ? { ...p, is_active: !p.is_active } : p
        )
      );
    } catch (error) {
      console.error("Failed to update plan status", error);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900">
            {serviceName ?? "Service"} Plans
          </h2>
          <p className="text-sm text-zinc-500">
            Manage all plans for this service
          </p>
        </div>

        <Button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-zinc-900 text-white hover:bg-zinc-800"
        >
          <Plus className="w-4 h-4" />
          Add Plan
        </Button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center h-[60vh]">
          <div className="w-8 h-8 border-2 border-zinc-300 border-t-zinc-900 rounded-full animate-spin" />
        </div>
      ) : plans.length === 0 ? (
        <div className="text-center text-zinc-500 py-16">
          No plans found for this service
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className="border-zinc-200 hover:border-zinc-300 transition-colors"
            >
              <CardContent className="p-6 space-y-5">
                {/* Title + Price */}
                <div className="space-y-1">
                  <h3 className="text-lg font-medium text-zinc-900">
                    {plan.plan_name}
                  </h3>
                  <p className="text-sm text-zinc-500">
                    {plan.currency}{" "}
                    <span className="font-semibold text-zinc-800">
                      {plan.fee_amount.toLocaleString()}
                    </span>{" "}
                    / {plan.billing_cycle.charAt(0).toUpperCase() + plan.billing_cycle.slice(1)}
                  </p>
                </div>

                {/* Status + Toggle */}
                <div className="flex items-center justify-between pt-2">
                  <span
                    className={`text-sm font-medium ${
                      plan.is_active
                        ? "text-zinc-900"
                        : "text-zinc-400"
                    }`}
                  >
                    {plan.is_active ? "Active" : "Inactive"}
                  </span>

                  <Switch
                    checked={plan.is_active}
                    disabled={updatingId === plan.id}
                    onCheckedChange={() => togglePlanStatus(plan)}
                    className="data-[state=checked]:bg-zinc-900"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Plan Modal */}
      {isModalOpen && serviceId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <CreateServicePlanModal
            serviceId={serviceId}
            onClose={() => setIsModalOpen(false)}
            onCreated={fetchPlans}
          />
        </div>
      )}
    </div>
  );
}
