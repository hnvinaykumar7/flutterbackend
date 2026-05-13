import { NextFunction, Request, Response } from "express";
import { AppError } from "../../utils/errors";
import { sendSuccess } from "../../utils/response";
import { userService } from "./user.service";

const getAuthenticatedUserId = (req: Request): string => {
  if (!req.user?.id) {
    throw new AppError("Unauthorized", 401);
  }

  return req.user.id;
};

export class UserController {
  getMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await userService.getMe(getAuthenticatedUserId(req));
      return sendSuccess(res, 200, "User profile fetched successfully", user);
    } catch (error) {
      return next(error);
    }
  };

  updateMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await userService.updateMe(getAuthenticatedUserId(req), req.body);
      return sendSuccess(res, 200, "User profile updated successfully", user);
    } catch (error) {
      return next(error);
    }
  };

  deleteMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await userService.deleteMe(getAuthenticatedUserId(req));
      return sendSuccess(res, 200, "User deleted successfully");
    } catch (error) {
      return next(error);
    }
  };
}

export const userController = new UserController();
