import { configureStore } from "@reduxjs/toolkit";
import auth from "./authSlice";
import blogs from "./blogsSlice";

export default configureStore({ reducer: { auth, blogs } });
