import { createAsyncThunk } from "@reduxjs/toolkit";
import { getErrorMessage } from "../api/client";

export const createApiThunk = (type, request, options) =>
  createAsyncThunk(
    type,
    async (arg, { rejectWithValue }) => {
      try {
        return await request(arg);
      } catch (error) {
        return rejectWithValue({
          message: getErrorMessage(error),
          status: error.response?.status ?? null,
        });
      }
    },
    options,
  );
