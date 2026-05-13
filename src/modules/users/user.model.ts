import { User } from "@prisma/client";
import { UserProfile } from "./user.types";

export const toUserProfile = (user: User): UserProfile => ({
  id: user.id,
  fullName: user.fullName,
  email: user.email,
  mobileNumber: user.mobileNumber,
  role: user.role,
  authProvider: user.authProvider,
  isEmailVerified: user.isEmailVerified,
  isMobileVerified: user.isMobileVerified,
  status: user.status,
  lastLoginAt: user.lastLoginAt,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt
});
