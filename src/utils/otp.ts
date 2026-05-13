import crypto from "crypto";
import { env } from "../config/env";

export const generateOtp = (): string => {
  return crypto.randomInt(100000, 1000000).toString();
};

export const getOtpExpiryDate = (): Date => {
  return new Date(Date.now() + env.OTP_EXPIRES_IN_MINUTES * 60 * 1000);
};
