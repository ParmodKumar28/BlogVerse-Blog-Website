import jwt from "jsonwebtoken";
import env from "../config/env.js";

export const ACCESS_COOKIE = "accessToken";
export const REFRESH_COOKIE = "refreshToken";

// Production serves the client and API from different sites, which requires SameSite=None.
const cookieOptions = {
  httpOnly: true,
  secure: env.isProduction,
  sameSite: env.isProduction ? "none" : "lax",
};
const refreshCookieOptions = { ...cookieOptions, path: "/api/user" };

const sign = (user, { secret, ttlMs }) =>
  jwt.sign({ userId: user._id.toString(), tokenVersion: user.tokenVersion }, secret, {
    algorithm: "HS256",
    expiresIn: Math.floor(ttlMs / 1000),
  });

const verify = (token, { secret }) => {
  if (!token) return null;
  try {
    return jwt.verify(token, secret, { algorithms: ["HS256"] });
  } catch {
    return null;
  }
};

export const verifyAccessToken = (token) => verify(token, env.accessToken);
export const verifyRefreshToken = (token) => verify(token, env.refreshToken);

export const setAuthCookies = (res, user) => {
  res.cookie(ACCESS_COOKIE, sign(user, env.accessToken), {
    ...cookieOptions,
    maxAge: env.accessToken.ttlMs,
  });
  res.cookie(REFRESH_COOKIE, sign(user, env.refreshToken), {
    ...refreshCookieOptions,
    maxAge: env.refreshToken.ttlMs,
  });
};

export const clearAuthCookies = (res) => {
  res.clearCookie(ACCESS_COOKIE, cookieOptions);
  res.clearCookie(REFRESH_COOKIE, refreshCookieOptions);
};
