import ApiClient from "@/exchange/client";
// import { type User } from "../model";
import type { AuthPayload } from "@/features/auth/model/authStore";

import { useUsersStore } from "@/entities/user/model/userStore";
import { usePermissionsStore } from "../../../features/permissions/model/permissionStore";
import type { Permission } from "@/features/permissions/lib/RolesPermission.types";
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
