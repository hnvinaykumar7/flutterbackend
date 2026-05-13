import { NextFunction, Request, Response } from "express";
import { sendSuccess } from "../../utils/response";
import { authService } from "./auth.service";

export class AuthController {
  signupWithEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await authService.signupWithEmail(req.body);
      return sendSuccess(res, 201, "Signup successful", data);
    } catch (error) {
      return next(error);
    }
  };

  loginWithEmail = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await authService.loginWithEmail(req.body);
      return sendSuccess(res, 200, "Login successful", data);
    } catch (error) {
      return next(error);
    }
  };

  sendOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await authService.sendOtp(req.body);
      return sendSuccess(res, 200, "OTP sent successfully", data);
    } catch (error) {
      return next(error);
    }
  };

  verifyOtp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await authService.verifyOtp(req.body);
      return sendSuccess(res, 200, "OTP verified successfully", data);
    } catch (error) {
      return next(error);
    }
  };

  refreshToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await authService.refreshAccessToken(req.body.refreshToken);
      return sendSuccess(res, 200, "Access token refreshed successfully", data);
    } catch (error) {
      return next(error);
    }
  };
}

export const authController = new AuthController();
