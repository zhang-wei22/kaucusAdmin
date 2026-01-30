import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import CreateServiceModal from "@/components/ui/CreateServiceModal";
import {
  LIST_SERVICES,
  updateService,
  getService,
} from "../lib/servicesApi";
import { useServiceStore } from "../models/servicesStore";
import type { Service } from "../lib/services.types";

const SERVICE_LABELS: Record<Service["code"], string> = {
  spot: "Spot Market",
  futures: "Futures Market",
  private_market: "Private Market",
};

const SERVICE_BADGE_CLASSES: Record<Service["code"], string> = {
  spot: "bg-blue-100 text-blue-700",
  futures: "bg-purple-100 text-purple-700",
  private_market: "bg-gray-100 text-gray-700",
};

export default function ServicesPage() {
  const navigate = useNavigate();

  const services = useServiceStore((state) => state.services);
  const setServices = useServiceStore((state) => state.setServices);
  const updateServiceStatus = useServiceStore(
    (state) => state.updateServiceStatus
  );

  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [managingId, setManagingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const res = await LIST_SERVICES();
        if (Array.isArray(res)) {
          setServices(res);
        }
      } catch (err) {
        console.error("Failed to fetch services", err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [setServices]);

  const handleManageService = async (service: Service) => {
    try {
      setManagingId(service.id);
      const fullService = await getService(service.id);

      navigate(`/service-plans/${service.id}`, {
        state: { service: fullService },
      });
    } catch (error) {
      console.error("Failed to load service details", error);
    } finally {
      setManagingId(null);
    }
  };

  return (
    <div>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col px-3 md:px-6 py-4 md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Services</h2>
            <p className="text-sm text-gray-500">
              Manage all Services on the platform
            </p>
          </div>

          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#1570EF] text-white rounded-md px-4 py-2 flex items-center gap-2 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" /> Add Service
          </Button>
        </div>

        {/* Services List */}
        <div className="p-3 md:p-6">
          {loading ? (
            <div className="text-center text-gray-500 py-10">
              Loading services...
            </div>
          ) : services.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              No services found
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {services.map((service) => {
                const nextStatus = !service.is_active;

                return (
                  <div
                    key={service.id}
                    className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-lg">
                        {service.name}
                      </h3>

                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${SERVICE_BADGE_CLASSES[service.code]}`}
                      >
                        {SERVICE_LABELS[service.code]}
                      </span>
                    </div>

                    {service.description && (
                      <p className="text-sm text-gray-600 mt-2">
                        {service.description}
                      </p>
                    )}

                    {/* Actions */}
                    <div className="mt-4 flex items-center justify-between gap-3">
                      {/* Manage */}
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={managingId === service.id}
                        onClick={() => handleManageService(service)}
                      >
                        {managingId === service.id ? "Loading..." : "Manage"}
                      </Button>

                      {/* Status + Toggle */}
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-sm font-medium ${
                            service.is_active
                              ? "text-blue-600"
                              : "text-gray-500"
                          }`}
                        >
                          {service.is_active ? "Active" : "Inactive"}
                        </span>

                        {/* 🔵 UPDATED TO BLUE / GRAY TOGGLE */}
                        <button
                          onClick={async () => {
                            try {
                              await updateService({
                                code: service.code,
                                is_active: nextStatus,
                              });

                              updateServiceStatus(
                                service.code,
                                nextStatus
                              );
                            } catch (error) {
                              console.error(
                                "Failed to update status:",
                                error
                              );
                            }
                          }}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            service.is_active
                              ? "bg-blue-600"
                              : "bg-gray-200"
                          }`}
                        >
                          <span
                            className={`absolute h-4 w-4 rounded-full bg-white transition-transform ${
                              service.is_active
                                ? "translate-x-6"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <CreateServiceModal onClose={() => setIsModalOpen(false)} />
        </div>
      )}
    </div>
  );
}
