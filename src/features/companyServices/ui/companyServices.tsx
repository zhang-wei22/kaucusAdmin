"use client";

import React, { useEffect, useState } from "react";
import { useCompanyServiceStore } from "../models/companyServicesStore";
import { GET_ALL_COMPANY_SERVICES } from "../lib/companyServicesApi";
import type { CompanyService } from "../lib/companyServices.types";
import Notification from "@/components/ui/Notification";
import SuspendCompanyServiceModal from "../ui/suspendCompanyServiceModal";

const CompanyServices: React.FC = () => {
  const { services, setServices, setLoading, isLoading } =
    useCompanyServiceStore();

  const [notification, setNotification] = useState<{
    message: string;
    type?: "success" | "error";
  } | null>(null);

  const [selectedService, setSelectedService] =
    useState<CompanyService | null>(null);
  const [showSuspendModal, setShowSuspendModal] = useState(false);

  useEffect(() => {
    fetchCompanyServices();
  }, []);

  const fetchCompanyServices = async () => {
    try {
      setLoading(true);
      const res = await GET_ALL_COMPANY_SERVICES();

      if (res) {
        const mappedServices: CompanyService[] = res.map((item: any) => ({
          id: item.company_service.id,
          company_id: item.company_service.company_id,
          service_id: item.company_service.service_id,
          plan_id: item.company_service.plan_id,
          status: item.company_service.status,
          started_at: item.company_service.started_at,
          expires_at: item.company_service.expires_at,

          company_name: item.company?.name || "Unknown Company",
          company_website: item.company?.website || "",
          service_name: item.service?.name || "Unknown Service",
          service_description: item.service?.description || "",
          plan_name: item.plan?.plan_name || "Unknown Plan",
        }));

        setServices(mappedServices);
      }
    } catch {
      setNotification({
        message: "Failed to load company services",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const isSuspendAllowed = (status: CompanyService["status"]) =>
    status === "active";

  return (
    <div className="p-4 md:p-6">
      {/* Notification */}
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Company Services Dashboard
        </h2>
        <button
          onClick={fetchCompanyServices}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          Refresh
        </button>
      </div>

      {/* Content */}
      {services.length === 0 && !isLoading ? (
        <p className="text-gray-500 text-center text-lg">
          No company services available.
        </p>
      ) : (
        // <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="grid grid-cols-1 gap-6">

          {services.map((service) => {
            const canSuspend = isSuspendAllowed(service.status);

            return (
              <div
                key={service.id}
                className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition flex flex-col"
              >
               
                {/* Body */}
                <div className="p-5 flex flex-col gap-4">
                  {/* Company Header */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                    <h3 className="text-lg font-bold text-gray-800 truncate">
                      {service.company_name}
                    </h3>
                    {service.company_website && (
                      <a
                        href={`https://${service.company_website}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 text-sm hover:underline truncate"
                      >
                        {service.company_website}
                      </a>
                    )}
                  </div>

                  {/* Service Info */}
                  <div className="space-y-1">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Service:</span>{" "}
                      {service.service_name}
                    </p>
                    <p className="text-sm text-gray-700 line-clamp-3">
                      <span className="font-semibold">Description:</span>{" "}
                      {service.service_description}
                    </p>
                  </div>

                  {/* Plan & Dates */}
                  <div className="flex flex-col gap-1 text-sm text-gray-700">
                    <div>
                      <span className="font-semibold">Plan:</span>{" "}
                      {service.plan_name}
                    </div>
                    <div>
                      <span className="font-semibold">Start:</span>{" "}
                      {new Date(service.started_at).toLocaleDateString()}
                    </div>
                    <div>
                      <span className="font-semibold">Expires:</span>{" "}
                      {new Date(service.expires_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-auto p-5 border-t border-gray-200 flex items-center justify-end">

                  <button
                    disabled={!canSuspend}
                    onClick={() => {
                      setSelectedService(service);
                      setShowSuspendModal(true);
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                      canSuspend
                        ? "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                        : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    {canSuspend ? "Suspend Service" : "Service Suspended"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <p className="text-center mt-6 text-gray-500">Loading...</p>
      )}

      {/* Suspend Modal */}
      {showSuspendModal && selectedService && (
        <SuspendCompanyServiceModal
          service={selectedService}
          onClose={() => setShowSuspendModal(false)}
          onSuccess={() => {
            fetchCompanyServices();
            setNotification({
              message: "Company service suspended successfully",
              type: "success",
            });
          }}
        />
      )}
    </div>
  );
};

export default CompanyServices;
