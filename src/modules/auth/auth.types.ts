import { OtpPurpose } from "@prisma/client";
import { UserProfile } from "../users/user.types";

export type EmailSignupInput = {
  fullName: string;
  email: string;
  password: string;
};

export type EmailLoginInput = {
  email: string;
  password: string;
};

export type SendOtpInput = {
  mobileNumber: string;
  purpose: OtpPurpose;
};

export type VerifyOtpInput = {
  mobileNumber: string;
  otp: string;
  fullName?: string;
};

export type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  user: UserProfile;
};
