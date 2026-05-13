import { Router } from "express";
import { validationMiddleware } from "../../middlewares/validation.middleware";
import { authController } from "./auth.controller";
import {
  emailLoginSchema,
  emailSignupSchema,
  refreshTokenSchema,
  sendOtpSchema,
  verifyOtpSchema
} from "./auth.validation";

const router = Router();

router.post("/signup/email", validationMiddleware(emailSignupSchema), authController.signupWithEmail);
router.post("/login/email", validationMiddleware(emailLoginSchema), authController.loginWithEmail);
router.post("/otp/send", validationMiddleware(sendOtpSchema), authController.sendOtp);
router.post("/otp/verify", validationMiddleware(verifyOtpSchema), authController.verifyOtp);
router.post("/refresh-token", validationMiddleware(refreshTokenSchema), authController.refreshToken);

export const authRoutes = router;
