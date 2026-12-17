import bcrypt from "bcrypt";

import { removeUpload } from "../../../config/uploads.js";
import AppError from "../../../utils/AppError.js";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  clearAuthCookies,
  setAuthCookies,
  verifyAccessToken,
  verifyRefreshToken,
} from "../../../utils/token.util.js";
import {
  createUser,
  findUserByEmail,
  findUserById,
  findUserWithPassword,
  revokeUserSessions,
  updateUser,
} from "../model/user.repository.js";

const toPublicUser = ({ _id, username, email, profileImage, createdAt }) => ({
  _id,
  username,
  email,
  profileImage,
  createdAt,
});

const requireStrings = (values, message) => {
  if (!values.every((value) => typeof value === "string" && value.trim())) {
    throw new AppError(400, message);
  }
};

export const register = async (req, res) => {
  const { username, email, password } = req.body;
  requireStrings([username, email, password], "Username, email and password are required");
  if (password.length < 8) {
    throw new AppError(400, "Password must be at least 8 characters long");
  }

  const normalizedEmail = email.toLowerCase().trim();
  if (await findUserByEmail(normalizedEmail)) {
    throw new AppError(409, "An account with this email already exists");
  }

  await createUser({
    username: username.trim(),
    email: normalizedEmail,
    password: await bcrypt.hash(password, 12),
  });

  res.status(201).json({ message: "Account created" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  requireStrings([email, password], "Email and password are required");

  const user = await findUserWithPassword(email.toLowerCase().trim());
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new AppError(401, "Incorrect email or password");
  }

  setAuthCookies(res, user);
  res.json({ user: toPublicUser(user) });
};

export const currentUser = (req, res) => {
  res.json({ user: toPublicUser(req.user) });
};

export const refresh = async (req, res) => {
  const token = req.cookies?.[REFRESH_COOKIE];
  // A visitor without a session is normal, not an error.
  if (!token) return res.json({ user: null });

  const payload = verifyRefreshToken(token);
  const user = payload && (await findUserById(payload.userId));
  if (!user || user.tokenVersion !== payload.tokenVersion) {
    clearAuthCookies(res);
    throw new AppError(401, "Session expired. Please sign in again");
  }

  setAuthCookies(res, user);
  res.json({ user: toPublicUser(user) });
};

export const updateProfile = async (req, res) => {
  const updates = {};
  const username = typeof req.body?.username === "string" ? req.body.username.trim() : "";
  if (username) updates.username = username;
  if (req.file) updates.profileImage = `/uploads/${req.file.filename}`;
  if (!Object.keys(updates).length) throw new AppError(400, "Nothing to update");

  let user;
  try {
    user = await updateUser(req.user._id, updates);
  } catch (error) {
    await removeUpload(updates.profileImage);
    throw error;
  }

  if (req.file) await removeUpload(req.user.profileImage);
  res.json({ user: toPublicUser(user) });
};

export const logout = async (req, res) => {
  const payload =
    verifyAccessToken(req.cookies?.[ACCESS_COOKIE]) ||
    verifyRefreshToken(req.cookies?.[REFRESH_COOKIE]);

  if (payload) await revokeUserSessions(payload.userId);

  clearAuthCookies(res);
  res.json({ message: "Signed out" });
};
