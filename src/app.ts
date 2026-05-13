import cors from "cors";
import express, { Request, Response } from "express";
import helmet from "helmet";
import morgan from "morgan";
import { authRoutes } from "./modules/auth/auth.routes";
import { userRoutes } from "./modules/users/user.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { AppError } from "./utils/errors";
import { sendSuccess } from "./utils/response";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/health", (_req: Request, res: Response) => {
  return sendSuccess(res, 200, "Service is healthy", {
    service: "user-auth",
    uptime: process.uptime()
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);

app.use((_req, _res, next) => {
  next(new AppError("Route not found", 404));
});

app.use(errorMiddleware);
