import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import EditPermissionModal from "./EditPermissionModal";

export function PermissionRowActions({ permission }: { permission: any }) {
  const [openMenu, setOpenMenu] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setOpenMenu((v) => !v)}
          className="
            inline-flex h-8 w-8 items-center justify-center
            rounded-md border
            hover:bg-gray-100
            focus:outline-none focus:ring-2 focus:ring-blue-500
          "
        >
          <MoreHorizontal className="h-4 w-4 text-gray-600" />
        </button>

        {openMenu && (
          <div
            className="
      absolute right-0 z-50 mt-2 w-32
      rounded-md border bg-white shadow-lg
      flex flex-col
    "
          >
            <button
              className="
        w-full px-3 py-2 text-left text-sm
        hover:bg-gray-100
      "
              onClick={() => {
                setOpenEdit(true);
                setOpenMenu(false);
              }}
            >
              Edit
            </button>
            <button
              className="
        w-full px-3 py-2 text-left text-sm text-red-600
        hover:bg-red-50
      "
              onClick={() => {
                setOpenMenu(false);
                console.log("delete", permission.id);
              }}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      <EditPermissionModal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        permission={permission}
      />
    </>
  );
}
