import { createSlice } from "@reduxjs/toolkit";
import { blogsApi } from "../api/blogs";
import { createApiThunk } from "./createApiThunk";

export const fetchBlogs = createApiThunk("blogs/list", () => blogsApi.list(), {
  condition: (_, { getState }) => getState().blogs.status !== "loading",
});
export const fetchBlog = createApiThunk("blogs/get", blogsApi.get);
export const createBlog = createApiThunk("blogs/create", blogsApi.create);
export const updateBlog = createApiThunk("blogs/update", ({ id, data }) => blogsApi.update(id, data));
export const deleteBlog = createApiThunk("blogs/delete", blogsApi.remove);

const blogsSlice = createSlice({
  name: "blogs",
  initialState: {
    items: [],
    status: "idle",
    error: null,
    current: null,
    currentError: null,
    currentRequestId: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, { payload }) => {
        state.status = "ready";
        state.items = payload;
      })
      .addCase(fetchBlogs.rejected, (state, { payload }) => {
        state.status = "failed";
        state.error = payload?.message;
      })
      .addCase(fetchBlog.pending, (state, { meta }) => {
        state.current = null;
        state.currentError = null;
        state.currentRequestId = meta.requestId;
      })
      .addCase(fetchBlog.fulfilled, (state, { payload, meta }) => {
        if (meta.requestId === state.currentRequestId) state.current = payload;
      })
      .addCase(fetchBlog.rejected, (state, { payload, meta }) => {
        if (meta.requestId === state.currentRequestId) state.currentError = payload;
      })
      .addCase(createBlog.fulfilled, (state, { payload }) => {
        state.items.unshift(payload.blog);
      })
      .addCase(updateBlog.fulfilled, (state, { payload }) => {
        state.items = state.items.map((item) => (item._id === payload.blog._id ? payload.blog : item));
        state.current = payload.blog;
      })
      .addCase(deleteBlog.fulfilled, (state, { meta }) => {
        state.items = state.items.filter((item) => item._id !== meta.arg);
      });
  },
});

export const selectBlogs = (state) => state.blogs;
export default blogsSlice.reducer;
