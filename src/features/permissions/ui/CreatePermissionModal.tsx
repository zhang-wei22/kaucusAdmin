import { CREATE_PERMISSION } from "@/entities/user/api/userApi";
import { act, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CreatePermissionModal({ open, onClose }: Props) {
  const [role, setRole] = useState("");
  const [verb, setVerb] = useState("");
  const [path, setPath] = useState("");
  const [action, setAction] = useState("");
  const [topic, setTopic] = useState("");

  if (!open) return null;

  const handleCreate = async () => {
      console.log("deuce");
    if (!role || !verb || !path || !action) return;

    // create permission
    const res = await CREATE_PERMISSION({ path, action, role, verb, topic });
    console.log(res, "linguard");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-gray-800">
          Create Permission
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4">
          {/* Role */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Role <span className="text-red-500">*</span>
            </label>
            <input
              className="
                mt-1 w-full rounded-lg border px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              placeholder="e.g. admin, superadmin"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>

          {/* Verb */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Verb <span className="text-red-500">*</span>
            </label>
            <input
              className="
                mt-1 w-full rounded-lg border px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              placeholder="e.g. CREATE, READ, UPDATE, DELETE"
              value={verb}
              onChange={(e) => setVerb(e.target.value)}
            />
          </div>

          {/* Path */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Path <span className="text-red-500">*</span>
            </label>
            <input
              className="
                mt-1 w-full rounded-lg border px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              placeholder="e.g. /api/v1/users"
              value={path}
              onChange={(e) => setPath(e.target.value)}
            />
          </div>

          {/* Action */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Action <span className="text-red-500">*</span>
            </label>
            <input
              className="
                mt-1 w-full rounded-lg border px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              placeholder="e.g. ACCEPT"
              value={action}
              onChange={(e) => setAction(e.target.value)}
            />
          </div>
          {/* Topic */}
          <div>
            <label className="text-sm font-medium text-gray-700">Topic</label>
            <input
              className="
                mt-1 w-full rounded-lg border px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
              placeholder="e.g. users, permissions"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="
              rounded-lg border px-4 py-2 text-sm
              hover:bg-gray-100
            "
          >
            Cancel
          </button>

          <button
            onClick={handleCreate}
            className="
              rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:cursor-pointer
              hover:bg-blue-700
              disabled:opacity-50
            "
            // disabled={!role || !verb || !path || !topic}
          >
            Create Permission
          </button>
        </div>
      </div>
    </div>
  );
}
