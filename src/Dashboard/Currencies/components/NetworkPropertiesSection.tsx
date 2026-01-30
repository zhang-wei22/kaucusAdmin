import { useMemo, useState } from "react";

/* ======================
   TYPES
====================== */
interface PropertyItem {
  key: string;
  value: string;
}

interface InputFieldProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
}

/* ======================
   REUSABLE INPUT
====================== */
const PropertyInput = ({ placeholder, value, onChange }: InputFieldProps) => (
  <input
    type="text"
    placeholder={placeholder}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="h-11 w-full rounded-md border border-gray-300 px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />
);

/* ======================
   MAIN COMPONENT
====================== */
const NetworkPropertiesSection = () => {
  const [properties, setProperties] = useState<PropertyItem[]>([
    { key: "", value: "" },
  ]);

  const addProperty = () => {
    setProperties((prev) => [...prev, { key: "", value: "" }]);
  };

  const updateProperty = (
    index: number,
    field: "key" | "value",
    value: string,
  ) => {
    setProperties((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)),
    );
  };

  const propertiesJson = useMemo(() => {
    const obj: Record<string, string> = {};
    properties.forEach((prop) => {
      if (prop.key.trim()) {
        obj[prop.key] = prop.value;
      }
    });
    return JSON.stringify(obj, null, 2);
  }, [properties]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {/* LEFT — PROPERTIES */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-lg">Properties</h2>
          <button
            type="button"
            onClick={addProperty}
            className="text-sm text-blue-600 font-medium hover:underline"
          >
            + Add property
          </button>
        </div>

        <div className="space-y-4">
          {properties.map((property, index) => (
            <div key={index} className="grid grid-cols-2 gap-4">
              <PropertyInput
                placeholder="Key"
                value={property.key}
                onChange={(value) => updateProperty(index, "key", value)}
              />
              <PropertyInput
                placeholder="Value"
                value={property.value}
                onChange={(value) => updateProperty(index, "value", value)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — JSON */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 flex flex-col">
        <h2 className="font-semibold text-lg mb-4">JSON</h2>

        <textarea
          readOnly
          value={propertiesJson}
          className="flex-1 w-full rounded-md border border-gray-300 p-4 text-sm bg-gray-50 font-mono focus:outline-none resize-none"
        />

        <div className="flex justify-end mt-6">
          <button
            type="button"
            className="px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default NetworkPropertiesSection;
