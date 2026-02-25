import { UPDATE_PERMISSION } from "@/entities/user/api/userApi";
import { useEffect, useState } from "react";
import type { Permission } from "../lib/RolesPermission.types";

interface Props {
  open: boolean;
  onClose: () => void;
  permission: Permission;
}

export default function EditPermissionModal({
  open,
  onClose,
  permission,
}: Props) {
  const [role, setRole] = useState(permission.role);
  const [verb, setVerb] = useState(permission.verb);
  const [path, setPath] = useState(permission.path);
  const [topic, setTopic] = useState(permission.topic);
  const [action, setAction] = useState(permission.action);

  useEffect(() => {
    if (permission) {
      setRole(permission.role ?? "");
      setVerb(permission.verb ?? "");
      setPath(permission.path ?? "");
      setTopic(permission.topic ?? "");
    }
  }, [permission]);

  const handleUpdatePermission = async () => {
    const res = await UPDATE_PERMISSION({
      id: permission.id,
      action,
      role,
      verb,
      path,
      topic,
    });

    console.log(res, "awaiting intelligence!");
    if (!res?.success) return;
    onClose?.();
    alert("Updated!!!");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg rounded-xl bg-white shadow-xl animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Edit Permission
            </h2>
            <p className="text-sm text-gray-500">Modify role access rules</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Role */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <input
                className="w-full rounded-lg border px-3 py-2 text-sm
              focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                placeholder="admin, superadmin"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>

            {/* Verb */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Verb
              </label>
              <input
                className="w-full rounded-lg border px-3 py-2 text-sm
              focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                placeholder="READ, CREATE"
                value={verb}
                onChange={(e) => setVerb(e.target.value)}
              />
            </div>

            {/* Topic */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Topic
              </label>
              <input
                className="w-full rounded-lg border px-3 py-2 text-sm
              focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                placeholder="users, permissions"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            {/* Path */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                API Path
              </label>
              <input
                className="w-full rounded-lg border px-3 py-2 text-sm font-mono
              focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                placeholder="/api/v1/users"
                value={path}
                onChange={(e) => setPath(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t bg-gray-50 px-6 py-4 rounded-b-xl">
          <button
            onClick={onClose}
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleUpdatePermission}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white
          hover:bg-blue-700 focus:ring-2 focus:ring-blue-500/40"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
