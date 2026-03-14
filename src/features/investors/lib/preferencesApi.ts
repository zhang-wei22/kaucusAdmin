import ApiClient from "@/exchange/client";
import { PreferencesResponse, CreateOptionPayload, UpdateOptionPayload } from "./investors.types";

export const GET_ADMIN_PREFERENCES = async (): Promise<PreferencesResponse | null> => {
    try {
        const { data: res } = await new ApiClient("broker").get(`/admin/preferences`);

        if (res) {
            return res as PreferencesResponse;
        }

        return null;
    } catch (error) {
        console.error("Error fetching preferences:", error);
        return null;
    }
};

export const CREATE_PREFERENCE_OPTION = async (payload: CreateOptionPayload): Promise<boolean> => {
    try {
        await new ApiClient("broker").post(`/admin/preferences/option`, payload);
        return true;
    } catch (error) {
        console.error("Error creating preference option:", error);
        return false;
    }
};

export const UPDATE_PREFERENCE_OPTION = async (id: string, payload: UpdateOptionPayload): Promise<boolean> => {
    try {
        await new ApiClient("broker").put(`/admin/preferences/option/${id}`, payload);
        return true;
    } catch (error) {
        console.error("Error updating preference option:", error);
        return false;
    }
};

export const DELETE_PREFERENCE_OPTION = async (id: string): Promise<boolean> => {
    try {
        await new ApiClient("broker").delete(`/admin/preferences/option/${id}`);
        return true;
    } catch (error) {
        console.error("Error deleting preference option:", error);
        return false;
    }
};
