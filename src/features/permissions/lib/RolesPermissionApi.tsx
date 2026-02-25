/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiClient from "@/exchange/client";
import { Permission, PermissionParams } from "./RolesPermission.types";

export const ROLES_PERMISSIONS = async (
  params?: PermissionParams,
): Promise<Permission[]> => {
  try {
    const page = params?.page || 1;
    const limit = params?.limit || 100;
    const response = await new ApiClient("auth").get(
      `/admin/permissions?page=${page}&limit=${limit}`,
    );

    return Array.isArray(response) ? response : response.data || [];
  } catch (error: any) {
    return [];
  }
};

export interface CreatePermissionPayload {
  role: string;
  verb: string;
  path: string;
  action: "ACCEPT" | "AUDIT" | "DROP";
  topic?: string;
}

export const CREATE_PERMISSION = async (
  payload: CreatePermissionPayload,
): Promise<Permission> => {
  try {
    const response = await new ApiClient("auth").post("/admin/permissions", {
      role: payload.role,
      verb: payload.verb,
      path: payload.path,
      action: payload.action,
      topic: payload.topic || "EMPTY",
    });

    return response.data || response;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message ||
        error.message ||
        "Failed to create permission",
    );
  }
};
