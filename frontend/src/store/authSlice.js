import { createSlice } from "@reduxjs/toolkit";
import { usersApi } from "../api/users";
import { createApiThunk } from "./createApiThunk";

export const restoreSession = createApiThunk("auth/restore", () => usersApi.refresh());
export const register = createApiThunk("auth/register", usersApi.register);
export const login = createApiThunk("auth/login", usersApi.login);
export const logout = createApiThunk("auth/logout", () => usersApi.logout());
export const updateProfile = createApiThunk("auth/updateProfile", usersApi.updateProfile);

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, isReady: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.fulfilled, (state, { payload }) => {
        // A sign-in that finished first must not be overwritten by a slow restore.
        if (!state.isReady) state.user = payload.user;
        state.isReady = true;
      })
      .addCase(restoreSession.rejected, (state) => {
        state.isReady = true;
      })
      .addCase(login.fulfilled, (state, { payload }) => {
        state.user = payload.user;
        state.isReady = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      })
      .addCase(updateProfile.fulfilled, (state, { payload }) => {
        state.user = payload.user;
      });
  },
});

export const selectAuth = (state) => state.auth;
export default authSlice.reducer;
