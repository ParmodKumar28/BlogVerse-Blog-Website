import dotenv from "dotenv";

dotenv.config();

const required = ["DB_URL", "ACCESS_TOKEN_SECRET", "REFRESH_TOKEN_SECRET"];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) {
  throw new Error(`Missing environment variable(s): ${missing.join(", ")}`);
}

const { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } = process.env;
if (ACCESS_TOKEN_SECRET.length < 32 || REFRESH_TOKEN_SECRET.length < 32) {
  throw new Error("Token secrets must be at least 32 characters long");
}
if (ACCESS_TOKEN_SECRET === REFRESH_TOKEN_SECRET) {
  throw new Error("ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET must differ");
}

const withoutTrailingSlash = (url) => url?.replace(/\/$/, "");

const env = {
  port: Number(process.env.PORT) || 8000,
  isProduction: process.env.NODE_ENV === "production",
  dbUrl: process.env.DB_URL,
  allowedOrigins: [
    process.env.NODE_ENV !== "production" && "http://localhost:3000",
    withoutTrailingSlash(process.env.FRONTEND_URL),
    withoutTrailingSlash(process.env.NETLIFY_URL),
  ].filter(Boolean),
  accessToken: {
    secret: ACCESS_TOKEN_SECRET,
    ttlMs: Number(process.env.ACCESS_TOKEN_TTL_MIN || 15) * 60 * 1000,
  },
  refreshToken: {
    secret: REFRESH_TOKEN_SECRET,
    ttlMs: Number(process.env.REFRESH_TOKEN_TTL_DAYS || 7) * 24 * 60 * 60 * 1000,
  },
};

export default env;
