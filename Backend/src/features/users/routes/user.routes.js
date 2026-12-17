import express from "express";

import verifyToken from "../../../middlewares/auth.js";
import upload from "../../../middlewares/multer.middleware.js";
import { authLimiter } from "../../../middlewares/rateLimiter.js";
import asyncHandler from "../../../utils/asyncHandler.js";
import {
  currentUser,
  login,
  logout,
  refresh,
  register,
  updateProfile,
} from "../controller/user.controller.js";

const router = express.Router();

router.post("/register", authLimiter, asyncHandler(register));
router.post("/login", authLimiter, asyncHandler(login));
router.post("/logout", asyncHandler(logout));
router.post("/refresh", asyncHandler(refresh));
router.get("/me", verifyToken, currentUser);
router.put("/profile", verifyToken, upload.single("profileImage"), asyncHandler(updateProfile));

export default router;
