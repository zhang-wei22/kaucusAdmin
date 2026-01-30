import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { CREATE_SERVICE_PLAN } from "../lib/servicePlansApi";
import type { CreateServicePlanPayload } from "../lib/servicePlans.types";

interface Props {
    serviceId: string;
    onClose: () => void;
    onCreated: () => void;
}

export default function CreateServicePlanModal({
    serviceId,
    onClose,
    onCreated,
}: Props) {
    const [form, setForm] = useState<CreateServicePlanPayload>({
        service_id: serviceId,
        plan_name: "",
        fee_amount: 0,
        currency: "NGN",
        billing_cycle: "monthly",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]:
                name === "fee_amount" ? Number(value) : value,
        }));
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            await CREATE_SERVICE_PLAN(form);
            onCreated();
            onClose();
        } catch (error) {
            console.error("Failed to create service plan", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Add Service Plan</h3>
                <button onClick={onClose}>
                    <X className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                </button>
            </div>

            {/* Form */}
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-gray-700">
                        Plan Name
                    </label>
                    <input
                        name="plan_name"
                        value={form.plan_name}
                        onChange={handleChange}
                        placeholder="e.g. Premium"
                        className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="text-sm font-medium text-gray-700">
                        Fee Amount
                    </label>
                    <input
                        type="number"
                        name="fee_amount"
                        value={form.fee_amount || ""}
                        onChange={handleChange}
                        placeholder="50000"
                        className="mt-1 w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Currency
                        </label>
                        <input
                            name="currency"
                            value={form.currency}
                            onChange={handleChange}
                            className="mt-1 w-full border rounded-md px-3 py-2 text-sm"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Billing Cycle
                        </label>
                        <select
                            name="billing_cycle"
                            value={form.billing_cycle}
                            onChange={handleChange}
                            className="mt-1 w-full border rounded-md px-3 py-2 text-sm"
                        >
                            <option value="monthly">Monthly</option>
                            <option value="one_time">One Time</option>
                            <option value="per_trade">Per Trade</option>
                            <option value="yearly">Yearly</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline" onClick={onClose}>
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    disabled={loading || !form.plan_name || !form.fee_amount}
                    className="bg-[#1570EF] text-white"
                >
                    {loading ? "Creating..." : "Create Plan"}
                </Button>
            </div>
        </div>
    );
}
