import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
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

  // ────────────────────── Fetch Plans ──────────────────────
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
        status: plan.is_active ? "false" : "true",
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
    <div className="max-w-7xl mx-auto px-3 md:px-6 py-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-semibold">
            {serviceName ?? "Service"} Plans
          </h2>
          <p className="text-sm text-gray-500">
            Manage all plans for this service
          </p>
        </div>

        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#1570EF] text-white flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Plan
        </Button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center text-gray-500 py-10">
          Loading service plans...
        </div>
      ) : plans.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          No plans found for this service
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-semibold text-lg">{plan.plan_name}</h3>

                {/* 🔹 Status Badge */}
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    plan.is_active
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {plan.is_active ? "Active" : "Inactive"}
                </span>
              </div>

              <p className="text-sm text-gray-600 mt-2">
                {plan.currency} {plan.fee_amount.toLocaleString()} /{" "}
                {plan.billing_cycle}
              </p>

              {/* 🔵 Toggle Switch */}
              <div className="mt-4 flex justify-end">
                <button
                  disabled={updatingId === plan.id}
                  onClick={() => togglePlanStatus(plan)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    plan.is_active ? "bg-blue-600" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                      plan.is_active ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Plan Modal */}
      {isModalOpen && serviceId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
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
