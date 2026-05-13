import { Response } from "express";

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown[];
};

export const sendSuccess = <T>(res: Response, statusCode: number, message: string, data?: T) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data: data ?? ({} as T)
  } satisfies ApiResponse<T>);
};

export const sendError = (res: Response, statusCode: number, message: string, errors: unknown[] = []) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors
  } satisfies ApiResponse<never>);
};
