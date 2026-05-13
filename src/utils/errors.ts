export type ErrorDetail = {
  field?: string;
  message: string;
};

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly errors: ErrorDetail[];
  public readonly isOperational = true;

  constructor(message: string, statusCode = 500, errors: ErrorDetail[] = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const notFound = (resource = "Resource") => new AppError(`${resource} not found`, 404);
