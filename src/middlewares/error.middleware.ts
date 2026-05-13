import { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { AppError } from "../utils/errors";
import { sendError } from "../utils/response";
import { env } from "../config/env";

export const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (error instanceof AppError) {
    return sendError(res, error.statusCode, error.message, error.errors);
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    return sendError(res, 409, "A record with this value already exists", [
      { field: Array.isArray(error.meta?.target) ? error.meta?.target.join(".") : "unknown", message: "Must be unique" }
    ]);
  }

  const errors = env.NODE_ENV === "production" ? [] : [{ message: error.message, stack: error.stack }];
  return sendError(res, 500, "Internal server error", errors);
};
