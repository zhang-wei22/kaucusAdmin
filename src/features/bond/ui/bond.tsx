"use client";

import React, { useEffect, useState } from "react";
import { useBondStore } from "../models/bondStore";
import {
  LIST_BOND_ISSUERS,
  LIST_ACTIVE_BONDS,
  UPDATE_BOND_ISSUER_STATUS,
  UPDATE_BOND_STATUS,
  CREATE_BOND_ISSUER,
  CREATE_BOND,
} from "../lib/bondApi";
import Notification from "@/components/ui/Notification";
import CreateBondIssuerModal from "./createBondIssuerModal";
import CreateBondModal from "./createBondModal";
import { ArrowLeftRight } from "lucide-react";

/* ────────────── Toggle Switch ────────────── */
interface ToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

const ToggleSwitch: React.FC<ToggleProps> = ({ enabled, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
        ${enabled ? "bg-blue-600" : "bg-gray-200"}
      `}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
          ${enabled ? "translate-x-6" : "translate-x-1"}
        `}
      />
    </button>
  );
};

const Bond: React.FC = () => {
  const {
    issuers,
    bonds,
    setIssuers,
    setBonds,
    updateIssuerStatus,
    updateBondStatus,
    setLoading,
    isLoading,
  } = useBondStore();

  const [view, setView] = useState<"issuers" | "bonds">("issuers");
  const [showIssuerModal, setShowIssuerModal] = useState(false);
  const [showBondModal, setShowBondModal] = useState(false);
  const [notification, setNotification] = useState<{
    message: string;
    type?: "success" | "error";
  } | null>(null);

  useEffect(() => {
    fetchIssuers();
  }, []);

  /* ────────────── Fetchers ────────────── */
  const fetchIssuers = async () => {
    try {
      setLoading(true);
      const res = await LIST_BOND_ISSUERS();
      if (res) {
        const mappedIssuers = res.map((i: any) => ({
          id: i.ID,
          name: i.Name,
          issuer_type: i.IssuerType,
          country: i.Country,
          is_active: i.IsActive,
        }));
        setIssuers(mappedIssuers);
      }
      setView("issuers");
    } catch {
      setNotification({
        message: "Failed to load bond issuers",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchBonds = async () => {
    try {
      setLoading(true);
      const res = await LIST_ACTIVE_BONDS();
      if (res) setBonds(res);
      setView("bonds");
    } catch {
      setNotification({
        message: "Failed to load active bonds",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  /* ────────────── Actions ────────────── */
  const handleIssuerStatusToggle = async (
    issuerId: string,
    currentStatus: boolean
  ) => {
    try {
      await UPDATE_BOND_ISSUER_STATUS({
        issuer_id: issuerId,
        is_active: !currentStatus,
      });
      updateIssuerStatus(issuerId, !currentStatus);
      setNotification({
        message: `Issuer ${!currentStatus ? "activated" : "deactivated"}`,
      });
    } catch {
      setNotification({
        message: "Failed to update issuer status",
        type: "error",
      });
    }
  };

  const handleBondStatusToggle = async (
    bondId: string,
    currentStatus: string
  ) => {
    const nextStatus = currentStatus === "active" ? "defaulted" : "active";

    try {
      await UPDATE_BOND_STATUS({
        bond_id: bondId,
        status: nextStatus,
      });
      updateBondStatus(bondId, nextStatus);
      setNotification({
        message: `Bond marked as ${nextStatus}`,
      });
    } catch {
      setNotification({
        message: "Failed to update bond status",
        type: "error",
      });
    }
  };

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
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-blue-50 p-4 rounded-xl">
        <h2 className="text-xl font-bold text-blue-800">
          {view === "issuers" ? "Bond Issuers" : "Active Bonds"}
        </h2>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowIssuerModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            Create Bond Issuer
          </button>

          <button
            onClick={() => setShowBondModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            Create Bond
          </button>

          <button
            onClick={view === "issuers" ? fetchBonds : fetchIssuers}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            <ArrowLeftRight size={16} />
            {view === "issuers" ? "Load Active Bonds" : "Load Bond Issuers"}
          </button>
        </div>
      </div>

      {/* ────────────── ISSUERS VIEW ────────────── */}
      {view === "issuers" && (
        <>
          {issuers.length === 0 && !isLoading ? (
            <p className="text-gray-500 text-center">
              No bond issuers available.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {issuers.map((issuer) => (
                <div
                  key={issuer.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 shadow hover:shadow-lg transition"
                >
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 truncate">
                    {issuer.name}
                  </h3>

                  <div className="text-sm text-gray-700 space-y-1 mb-4 font-medium">
                    <p>
                      <span className="text-gray-500">Type:</span>{" "}
                      {issuer.issuer_type}
                    </p>
                    <p>
                      <span className="text-gray-500">Country:</span>{" "}
                      {issuer.country}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span
                      className={`text-sm font-medium ${
                        issuer.is_active
                          ? "text-blue-600"
                          : "text-gray-500"
                      }`}
                    >
                      {issuer.is_active ? "Active" : "Inactive"}
                    </span>

                    <ToggleSwitch
                      enabled={issuer.is_active}
                      onToggle={() =>
                        handleIssuerStatusToggle(
                          issuer.id,
                          issuer.is_active
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ────────────── BONDS VIEW ────────────── */}
      {view === "bonds" && (
        <>
          {bonds.length === 0 && !isLoading ? (
            <p className="text-gray-500 text-center">
              No active bonds available.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bonds.map((bond) => (
                <div
                  key={bond.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 shadow hover:shadow-lg transition"
                >
                  <h3 className="text-lg font-semibold text-gray-800 truncate">
                    {bond.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {bond.code}
                  </p>

                  <div className="flex items-center justify-between">
                    <span
                      className={`text-sm font-medium ${
                        bond.status === "active"
                          ? "text-blue-600"
                          : "text-gray-500"
                      }`}
                    >
                      {bond.status === "active"
                        ? "Active"
                        : "Defaulted"}
                    </span>

                    <ToggleSwitch
                      enabled={bond.status === "active"}
                      onToggle={() =>
                        handleBondStatusToggle(
                          bond.id,
                          bond.status
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Loading */}
      {isLoading && (
        <p className="text-center mt-6 text-gray-500">Loading...</p>
      )}

      {/* Modals */}
      {showIssuerModal && (
        <CreateBondIssuerModal
          onClose={() => setShowIssuerModal(false)}
          onSubmit={async (payload) => {
            await CREATE_BOND_ISSUER(payload);
            setShowIssuerModal(false);
            fetchIssuers();
            setNotification({
              message: "Bond issuer created successfully",
            });
          }}
        />
      )}

      {showBondModal && (
        <CreateBondModal
          issuers={issuers}
          onClose={() => setShowBondModal(false)}
          onSubmit={async (payload) => {
            await CREATE_BOND(payload);
            setShowBondModal(false);
            setNotification({
              message: "Bond created successfully",
            });
          }}
        />
      )}
    </div>
  );
};

export default Bond;
