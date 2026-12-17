import { findUserById } from "../features/users/model/user.repository.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { ACCESS_COOKIE, verifyAccessToken } from "../utils/token.util.js";

const verifyToken = asyncHandler(async (req, res, next) => {
  const payload = verifyAccessToken(req.cookies?.[ACCESS_COOKIE]);
  if (!payload) throw new AppError(401, "Please sign in to continue");

  const user = await findUserById(payload.userId);
  if (!user || user.tokenVersion !== payload.tokenVersion) {
    throw new AppError(401, "Session expired. Please sign in again");
  }

  req.user = user;
  next();
});

export default verifyToken;
