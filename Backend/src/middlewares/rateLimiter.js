import rateLimit from "express-rate-limit";

const createLimiter = (max, message, options) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, error: message },
    ...options,
  });

export const apiLimiter = createLimiter(600, "Too many requests, please try again later.", {
  skip: (req) => req.method === "OPTIONS",
});

export const authLimiter = createLimiter(
  10,
  "Too many authentication attempts, please try again later.",
  { skipSuccessfulRequests: true },
);
