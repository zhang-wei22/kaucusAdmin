import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Layers, Server, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import CreateServiceModal from "@/components/ui/CreateServiceModal";
import {
  LIST_SERVICES,
  updateService,
  getService,
} from "../lib/servicesApi";
import { useServiceStore } from "../models/servicesStore";
import type { Service } from "../lib/services.types";

const formatServiceCode = (code: string) =>
  code
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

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
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Services</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground flex items-center gap-3">
              <Layers className="text-primary" />
              Services
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage all services available on the platform
            </p>
          </div>

          <Button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2"
          >
            <Plus size={16} />
            Add Service
          </Button>
        </div>
      </div>

      {/* Services Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-[40vh] text-muted-foreground">
          Loading services...
        </div>
      ) : services.length === 0 ? (
        <div className="flex items-center justify-center h-[40vh] text-muted-foreground">
          No services found
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => {
            const nextStatus = !service.is_active;

            return (
              <div
                key={service.id}
                className="p-4 border border-border rounded-xl hover:border-primary/50 transition-colors"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Server size={20} className="text-primary" />
                  </div>

                  <span className="text-xs px-2 py-1 rounded-full font-medium bg-muted text-muted-foreground">
                    {formatServiceCode(service.code)}
                  </span>
                </div>

                {/* Title */}
                <h4 className="font-semibold text-foreground mb-1">
                  {service.name}
                </h4>

                {/* Description */}
                {service.description && (
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {service.description.trim()}
                  </p>
                )}

                {/* Metadata */}
                <div className="space-y-1 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar size={12} />
                    <span>
                      Created{" "}
                      {new Date(service.created_at).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Status:</span>
                    <span
                      className={`font-medium ${
                        service.is_active
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                    >
                      {service.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={managingId === service.id}
                    onClick={() => handleManageService(service)}
                  >
                    {managingId === service.id ? "Loading..." : "Manage"}
                  </Button>

                  <button
                    onClick={async () => {
                      try {
                        await updateService({
                          code: service.code,
                          is_active: nextStatus,
                        });

                        updateServiceStatus(service.code, nextStatus);
                      } catch (error) {
                        console.error(
                          "Failed to update status:",
                          error
                        );
                      }
                    }}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      service.is_active
                        ? "bg-primary"
                        : "bg-muted"
                    }`}
                  >
                    <span
                      className={`absolute h-4 w-4 rounded-full bg-background transition-transform ${
                        service.is_active
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <CreateServiceModal onClose={() => setIsModalOpen(false)} />
        </div>
      )}
    </div>
  );
}
