import { normalizeError } from "@/shared/lib/utils/normalizeError";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginUser } from "../api";
import {
  getUserFromLocalStorage,
  removeUserFromLocalStorage,
  setUserFromLocalStorage,
} from "../lib";

export const login = createAsyncThunk(
  "identity/sessions",
  async (payload: { email: string; password: string }, thunkAPI) => {
    try {
      if (payload.email == "" || payload.password == "") {
        return thunkAPI.rejectWithValue("all.fields.are.required");
      }
      const user: any = await (loginUser as any)(payload);
      if (user.csrf_token) {
        localStorage.setItem("csrf_token", user.csrf_token);
      }
      setUserFromLocalStorage(user);
      return user;
    } catch (error: any) {
      let errorRs = normalizeError(error);
      return thunkAPI.rejectWithValue(errorRs);
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  removeUserFromLocalStorage();
});

export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, thunkAPI) => {
    try {
      const user = getUserFromLocalStorage();
      if (!user) throw new Error("Not authenticated");
      return { user };
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
