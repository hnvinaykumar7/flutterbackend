import { AuthProvider, UserRole, UserStatus } from "@prisma/client";

export type UserProfile = {
  id: string;
  fullName: string | null;
  email: string | null;
  mobileNumber: string | null;
  role: UserRole;
  authProvider: AuthProvider;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  status: UserStatus;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type UpdateMeInput = {
  fullName?: string | null;
};
