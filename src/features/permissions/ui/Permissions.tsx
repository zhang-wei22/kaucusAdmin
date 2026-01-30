import { Search } from "lucide-react";
import PermissionsTable from "./PermissionsTable";
import { useEffect, useState } from "react";
import { useLogin } from "@/features/auth/login/model";
import CreatePermissionModal from "./CreatePermissionModal";
import { LIST_PERMISSIONS } from "@/entities/user/api/userApi";

export default function Permissions() {
  const [openCreate, setOpenCreate] = useState(false);


  return (
    <div className="w-full min-h-screen bg-white px-4 py-4 sm:px-6 sm:py-6">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex flex-wrap items-center gap-3 text-lg sm:text-xl font-semibold text-gray-800">
            User Management
            <span className="flex items-center gap-2 text-sm text-gray-500">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 12L10 8L6 4"
                  stroke="#D5D7DA"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Permissions
            </span>
          </h1>

          <p className="mt-2 text-sm sm:text-base text-[#535862]">
            View, verify, and manage all users across the Kaucus platform
          </p>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          onClick={() => setOpenCreate(true)}
          className="
    inline-flex items-center gap-2
    rounded-lg bg-blue-600 px-4 py-2
    text-sm font-medium text-white
    shadow-sm
    hover:bg-blue-700
    focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
    active:bg-blue-800
    disabled:opacity-50 disabled:cursor-not-allowed
  "
        >
          + Create Permission
        </button>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <input
              className="w-full rounded-lg border py-2 pl-10 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          </div>

          <button className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 10H15M2.5 5H17.5M7.5 15H12.5"
                stroke="#414651"
                strokeWidth="1.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Filters
          </button>
        </div>
      </div>

      <PermissionsTable />

      <CreatePermissionModal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
      />
    </div>
  );
}
