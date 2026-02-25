import ApiClient from "@/exchange/client";
// import { type User } from "../model";
import type { AuthPayload } from "@/features/auth/model/authStore";

import { useUsersStore } from "@/entities/user/model/userStore";
import { usePermissionsStore } from "../../../features/permissions/model/permissionStore";
import type { Permission } from "@/features/permissions/lib/RolesPermission.types";
import type { User, GetUserByUidParams, Label } from "../lib/user.types";

interface LoginParams {
  email: string;
  password: string;
}
export const LOGIN = async (data: LoginParams): Promise<AuthPayload | null> => {
  try {
    const formData = new FormData();
    formData.append("email", data.email);
    formData.append("password", data.password);

    const payload = formData;

    const { data: res } = await new ApiClient("auth").post(
      "/identity/caucus",
      payload,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );

    console.log("------------res----------");
    console.log(res, "looop");

    return res;
  } catch (error: any) {
    console.log(error, "winifred");
    console.error(
      "Login failed:",
      error.response?.data || error.message || error,
    );
    return error;
  }
};

export const LIST_USERS = async (): Promise<any | null> => {
  try {
    const { data: res } = await new ApiClient("auth").get("admin/users");
    console.log("------------res----------");
    console.log({
      success: true,
      data: res,
    });

    // dispatch to zustand user store
    useUsersStore.getInitialState().setUsers(res);
    // useUsersStore().setUsers(res);

    return res;
  } catch (error: any) {
    console.error(
      "Login failed:",
      error.response?.data || error.message || error,
    );
    return error;
  }
};

/**
 * Fetch a user by their UID
 *
 * Endpoint: GET /users/:uid
 * Service: auth
 *
 * @param params - Object containing the user UID
 * @param params.uid - Unique user identifier (e.g., "ID4CFE617542")
 *
 * @returns User object with full profile data or null on error
 *
 * @example
 * const user = await GET_USER_BY_UID({ uid: "ID4CFE617542" });
 * if (user) {
 *   console.log(user.email); // "demo@contixs.com"
 * }
 */
export const GET_USER_BY_UID = async (
  params: GetUserByUidParams,
): Promise<User | null> => {
  try {
    // ✅ Validate input
    if (!params.uid || typeof params.uid !== "string") {
      const error = "Invalid UID provided";
      useUsersStore.getState().addError(error);
      console.error("❌ " + error);
      return null;
    }

    console.log(`📡 Fetching user with UID: ${params.uid}`);
    // ✅ Call API endpoint - use admin endpoint that works with auth service
    const { data: res } = await new ApiClient("auth").get(
      `/admin/users/${params.uid}`,
    );

    // ✅ Validate response
    if (!res || typeof res !== "object") {
      const error = "Invalid response from server";
      useUsersStore.getState().addError(error);
      console.error("❌ " + error);
      return null;
    }

    console.log("✅ User fetched successfully:", {
      email: res.email,
      uid: res.uid,
      role: res.role,
    });

    return res as User;
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || error.message || "Failed to fetch user";

    useUsersStore.getState().addError(errorMessage);

    console.error("❌ Failed to fetch user:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });

    return null;
  }
};

/**
 * Fetch a user by their ID (admin endpoint)
 *
 * Endpoint: GET /admin/users/:uid
 * Service: auth
 * Legacy function - kept for backward compatibility with useLogin.ts
 *
 * @param uid - User unique identifier
 * @returns User data or error
 */
export const GET_USER_BY_ID = async (uid: string): Promise<any | null> => {
  try {
    const { data: res } = await new ApiClient("auth").get(`admin/users/${uid}`);
    console.log("------------res----------");
    console.log({
      success: true,
      data: res,
    });

    // dispatch to zustand user store
    // useUsersStore.getInitialState().setUsers(res);
    // useUsersStore().setUsers(res);

    return res;
  } catch (error: any) {
    console.error(
      "Login failed:",
      error.response?.data || error.message || error,
    );
    return error;
  }
};

interface ListPermissionParams {
  page: number;
  limit?: number;
}
export const LIST_PERMISSIONS = async (
  payload: ListPermissionParams,
): Promise<any | null> => {
  // https://www.cubegroup.io/api/v2/auth/admin/permissions?page=9&limit=50
  try {
    const { data: res } = await new ApiClient("auth").get(
      `admin/permissions?page=${payload?.page || 1}&limit=${
        payload?.limit || 50
      }`,
    );
    console.log("------------res----------");
    console.log({
      success: true,
      data: res,
    });

    // dispatch to zustand user store
    usePermissionsStore.getState().setPermissions(res);

    return res;
  } catch (error: any) {
    console.error(
      "Login failed:",
      error.response?.data || error.message || error,
    );
    return error;
  }
};
interface CreatePermissionParams {
  role: string;
  path: string;
  topic?: string;
  action: string;
  verb: string;
}

export const CREATE_PERMISSION = async (
  data: CreatePermissionParams,
): Promise<any | null> => {
  try {
    const formData = new FormData();
    formData.append("role", data.role);
    formData.append("action", data.action);
    formData.append("path", data.path);
    formData.append("verb", data.verb);
    formData.append("topic", data?.topic || "");

    const payload = formData;
    const { data: res } = await new ApiClient("auth").post(
      `/admin/permissions`,
      payload,
    );
    console.log("------------res----------");
    console.log({
      success: true,
      data: res,
    });

    // dispatch to zustand user store
    // usePermissionsStore.getState().setPermissions(res);

    return res;
  } catch (error: any) {
    console.error(
      "Login failed:",
      error.response?.data || error.message || error,
    );
    return error;
  }
};
export const UPDATE_PERMISSION = async (
  data: Permission,
): Promise<any | null> => {
  try {
    const formData = new FormData();

    formData.append("id", data.id);
    formData.append("role", data.role);
    formData.append("action", data.action);
    formData.append("path", data.path);
    formData.append("verb", data.verb);
    formData.append("topic", data?.topic || "");

    const payload = formData;
    const { data: res } = await new ApiClient("auth").put(
      `/admin/permissions`,
      payload,
    );
    console.log("------------res----------");
    console.log({
      success: true,
      data: res,
    });

    // dispatch to zustand user store
    // usePermissionsStore.getState().setPermissions(res);

    return {
      success: true,
      data: res,
    };
  } catch (error: any) {
    console.error(
      "Login failed:",
      error.response?.data || error.message || error,
    );
    return {
      success: false,
      message: error,
    };
  }
};
export const DELETE_PERMISSOIN = async (): Promise<any | null> => {
  try {
    // const formData = new FormData();

    const { data: res } = await new ApiClient("auth").delete(
      `/admin/permissions`,
    );
    console.log("------------res----------");
    console.log({
      success: true,
      data: res,
    });

    // dispatch to zustand user store
    // usePermissionsStore.getState().setPermissions(res);

    return {
      success: true,
      data: res,
    };
  } catch (error: any) {
    console.error(
      "Login failed:",
      error.response?.data || error.message || error,
    );
    return {
      success: false,
      message: error,
    };
  }
};

/**
 * Add a label to a user
 *
 * Endpoint: POST /users/labels
 * Service: auth
 *
 * @param uid - User unique identifier
 * @param key - Label key (e.g., "email", "phone", "profile", "kyc", "address")
 * @param value - Label value (e.g., "verified", "pending", "rejected")
 * @param description - Optional label description
 * @param scope - Label scope (default: "public")
 *
 * @returns Label object or null on error
 */
export const ADD_USER_LABEL = async (
  uid: string,
  key: string,
  value: string,
  description?: string,
  scope: string = "public",
): Promise<Label | null> => {
  try {
    if (!uid || !key || !value) {
      console.error("❌ Missing required parameters for ADD_USER_LABEL");
      return null;
    }

    console.log(`📡 Adding label to user ${uid}: ${key}:${value}`);

    const urlencoded = new URLSearchParams();
    urlencoded.append("uid", uid);
    urlencoded.append("key", key);
    urlencoded.append("value", value);
    urlencoded.append("description", description || "");
    urlencoded.append("scope", scope);

    const { data: res } = await new ApiClient("auth").post(
      "/users/labels",
      urlencoded,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    console.log("✅ Label added successfully:", res);
    return res as Label;
  } catch (error: any) {
    const errorMessage =
      error.response?.data?.message || error.message || "Failed to add label";

    console.error("❌ Failed to add label:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });

    return null;
  }
};

/**
 * Delete a label from a user (MOCK - awaiting actual endpoint)
 *
 * @param uid - User unique identifier
 * @param labelKey - Label key to delete
 * @returns Success boolean
 */
export const DELETE_USER_LABEL = async (
  uid: string,
  labelKey: string,
): Promise<boolean> => {
  try {
    if (!uid || !labelKey) {
      console.error("❌ Missing required parameters for DELETE_USER_LABEL");
      return false;
    }

    console.log(`📡 Deleting label from user ${uid}: ${labelKey}`);

    // MOCK: Simulate deletion
    console.log(`✅ Label deleted successfully (MOCK): ${labelKey}`);
    return true;

    // TODO: Implement actual API call when endpoint is provided
    // const { data: res } = await new ApiClient("auth").delete(
    //   `/users/labels/${uid}/${labelKey}`
    // );
    // return res?.success || true;
  } catch (error: any) {
    console.error("❌ Failed to delete label:", error.message);
    return false;
  }
};

/**
 * Update a label for a user (MOCK - awaiting actual endpoint)
 *
 * @param uid - User unique identifier
 * @param labelKey - Label key to update
 * @param newValue - New label value
 * @param description - Updated description
 * @returns Updated label or null
 */
export const UPDATE_USER_LABEL = async (
  uid: string,
  labelKey: string,
  newValue: string,
  description?: string,
): Promise<Label | null> => {
  try {
    if (!uid || !labelKey || !newValue) {
      console.error("❌ Missing required parameters for UPDATE_USER_LABEL");
      return null;
    }

    console.log(
      `📡 Updating label for user ${uid}: ${labelKey} -> ${newValue}`,
    );

    // MOCK: Simulate update
    const mockLabel: Label = {
      key: labelKey,
      value: newValue,
      scope: "public",
      description: description || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    console.log(`✅ Label updated successfully (MOCK):`, mockLabel);
    return mockLabel;

    // TODO: Implement actual API call when endpoint is provided
    // const urlencoded = new URLSearchParams();
    // urlencoded.append("uid", uid);
    // urlencoded.append("key", labelKey);
    // urlencoded.append("value", newValue);
    // urlencoded.append("description", description || "");
    //
    // const { data: res } = await new ApiClient("auth").put(
    //   `/users/labels`,
    //   urlencoded
    // );
    // return res as Label;
  } catch (error: any) {
    console.error("❌ Failed to update label:", error.message);
    return null;
  }
};

/**
 * Update label value for a user (MOCK - awaiting actual endpoint)
 *
 * @param uid - User unique identifier
 * @param labelKey - Label key
 * @param newValue - New value (e.g., "verified", "pending")
 * @returns Updated label or null
 */
export const UPDATE_LABEL_VALUE = async (
  uid: string,
  labelKey: string,
  newValue: string,
): Promise<Label | null> => {
  try {
    if (!uid || !labelKey || !newValue) {
      console.error("❌ Missing required parameters for UPDATE_LABEL_VALUE");
      return null;
    }

    console.log(
      `📡 Updating label value for user ${uid}: ${labelKey} -> ${newValue}`,
    );

    // MOCK: Simulate update
    const mockLabel: Label = {
      key: labelKey,
      value: newValue,
      scope: "public",
      description: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    console.log(`✅ Label value updated successfully (MOCK):`, mockLabel);
    return mockLabel;

    // TODO: Implement actual API call when endpoint is provided
  } catch (error: any) {
    console.error("❌ Failed to update label value:", error.message);
    return null;
  }
};
