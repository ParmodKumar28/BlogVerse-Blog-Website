import express from "express";

import verifyToken from "../../../middlewares/auth.js";
import asyncHandler from "../../../utils/asyncHandler.js";
import { addBlog, editBlog, listBlogs, removeBlog, showBlog } from "../controller/blog.controller.js";

const router = express.Router();

router.route("/").get(asyncHandler(listBlogs)).post(verifyToken, asyncHandler(addBlog));
router
  .route("/:id")
  .get(asyncHandler(showBlog))
  .put(verifyToken, asyncHandler(editBlog))
  .delete(verifyToken, asyncHandler(removeBlog));

export default router;
