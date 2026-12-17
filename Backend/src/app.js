import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import mongoSanitize from "express-mongo-sanitize";
import helmet from "helmet";
import morgan from "morgan";

import env from "./config/env.js";
import { UPLOADS_DIR } from "./config/uploads.js";
import blogRouter from "./features/blogs/routes/blog.routes.js";
import userRouter from "./features/users/routes/user.routes.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";
import { apiLimiter } from "./middlewares/rateLimiter.js";
import AppError from "./utils/AppError.js";

const app = express();

app.set("trust proxy", 1);

// Rejecting unknown origins outright also protects the SameSite=None cookies from CSRF.
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || env.allowedOrigins.includes(origin)) return callback(null, true);
      callback(new AppError(403, "Not allowed by CORS"));
    },
    credentials: true,
  }),
);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(morgan(env.isProduction ? "combined" : "dev"));
app.use("/uploads", express.static(UPLOADS_DIR));

app.use(apiLimiter);
app.use(express.json({ limit: "500kb" }));
app.use(mongoSanitize());
app.use(cookieParser());

app.get("/", (req, res) => res.json({ status: "ok" }));
app.use("/api/user", userRouter);
app.use("/api/blog", blogRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
