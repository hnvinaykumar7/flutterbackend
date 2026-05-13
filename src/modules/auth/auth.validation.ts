import { OtpPurpose } from "@prisma/client";
import { z } from "zod";

const strongPassword = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must not exceed 72 characters")
  .regex(/[a-z]/, "Password must contain a lowercase letter")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/[0-9]/, "Password must contain a number")
  .regex(/[^A-Za-z0-9]/, "Password must contain a special character");

const mobileNumber = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, "Mobile number must be a valid 10-digit Indian number");

export const emailSignupSchema = z.object({
  body: z.object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().toLowerCase().email(),
    password: strongPassword
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const emailLoginSchema = z.object({
  body: z.object({
    email: z.string().trim().toLowerCase().email(),
    password: z.string().min(1)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const sendOtpSchema = z.object({
  body: z.object({
    mobileNumber,
    purpose: z.nativeEnum(OtpPurpose)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const verifyOtpSchema = z.object({
  body: z.object({
    mobileNumber,
    otp: z.string().regex(/^\d{6}$/, "OTP must be a 6-digit code"),
    fullName: z.string().trim().min(2).max(100).optional()
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});

export const refreshTokenSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(1)
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional()
});
