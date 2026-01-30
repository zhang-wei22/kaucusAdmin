"use client";

import React, { useState } from "react";
import { createService } from "@/features/services/lib/servicesApi";
import Notification from "@/components/ui/Notification";

export interface CreateServiceFormData {
    code: string;
    name: string;
    description: string;
}

interface Props {
    onClose: () => void;
}

const CreateServiceModal: React.FC<Props> = ({ onClose }) => {
    const [formData, setFormData] = useState<CreateServiceFormData>({
        code: "",
        name: "",
        description: "",
    });

    const [notification, setNotification] = useState<{
        message: string;
        type: "success" | "error";
    } | null>(null);

    const handleSubmit = async () => {
        try {
            if (!formData.code || !formData.name || !formData.description) {
                setNotification({
                    message: "All fields are required",
                    type: "error",
                });
                return;
            }

            await createService({
                code: formData.code,
                name: formData.name,
                description: formData.description,
            });

            setNotification({
                message: "Service created successfully",
                type: "success",
            });

            setTimeout(onClose, 800);
        } catch (error: any) {
            setNotification({
                message:
                    error.response?.data?.message || "Failed to create service",
                type: "error",
            });
        }
    };

    return (
        <div className="bg-white w-full max-w-[650px] p-3 rounded-xl shadow-xl px-3 md:px-6 relative">
            {/* Close button */}
            <button
                onClick={onClose}
                className="absolute right-4 top-2 md:top-4 text-gray-500 hover:text-black"
            >
                ✕
            </button>

            {/* Title */}
            <h2 className="text-xl font-semibold mb-6">New Service</h2>

            {/* Form */}
            <div className="space-y-5">
                {/* Code */}
                {/* Service Type */}
                <div>
                    <label className="text-sm text-gray-700">Service Type</label>
                    <select
                        className="w-full border rounded-lg px-3 py-2 mt-1 bg-white"
                        value={formData.code}
                        onChange={(e) =>
                            setFormData((p) => ({ ...p, code: e.target.value }))
                        }
                    >
                        <option value="">Select Service Type</option>
                        <option value="spot">Spot</option>
                        <option value="futures">Futures</option>
                        <option value="private_market">Private Market</option>
                    </select>
                </div>


                {/* Name */}
                <div>
                    <label className="text-sm text-gray-700">Service Name</label>
                    <input
                        className="w-full border rounded-lg px-3 py-2 mt-1"
                        placeholder="e.g. Spots Market"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="text-sm text-gray-700">Description</label>
                    <textarea
                        className="w-full border rounded-lg px-3 py-2 mt-1 resize-none"
                        rows={3}
                        placeholder="Brief description of the service"
                        value={formData.description}
                        onChange={(e) =>
                            setFormData((p) => ({ ...p, description: e.target.value }))
                        }
                    />
                </div>
            </div>

            {/* Footer buttons */}
            <div className="flex w-full gap-4 mt-8 border-t pt-4">
                <button
                    onClick={onClose}
                    className="px-6 py-2 border rounded-lg md:w-1/2 text-gray-700"
                >
                    Cancel
                </button>

                <button
                    onClick={handleSubmit}
                    className="px-6 py-2 bg-blue-600 md:w-1/2 text-white rounded-lg"
                >
                    Create Service
                </button>
            </div>

            {notification && (
                <Notification
                    message={notification.message}
                    type={notification.type}
                    onClose={() => setNotification(null)}
                />
            )}
        </div>
    );
};

export default CreateServiceModal;
