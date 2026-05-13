import { AuthProvider, UserStatus } from "@prisma/client";
import { prisma } from "../../config/db";
import { env } from "../../config/env";
import { compareHash, hashValue } from "../../utils/bcrypt";
import { AppError } from "../../utils/errors";
import { generateAccessToken, generateTokenPair, verifyRefreshToken } from "../../utils/jwt";
import { generateOtp, getOtpExpiryDate } from "../../utils/otp";
import { toUserProfile } from "../users/user.model";
import { userRepository } from "../users/user.repository";
import {
  AuthResponse,
  EmailLoginInput,
  EmailSignupInput,
  SendOtpInput,
  VerifyOtpInput
} from "./auth.types";

export class AuthService {
  async signupWithEmail(input: EmailSignupInput): Promise<AuthResponse> {
    const existingUser = await userRepository.findByEmail(input.email);

    if (existingUser) {
      throw new AppError("Email already exists", 409);
    }

    const passwordHash = await hashValue(input.password);
    const user = await userRepository.create({
      fullName: input.fullName,
      email: input.email,
      passwordHash,
      authProvider: AuthProvider.EMAIL
    });

    return this.buildAuthResponse(user.id);
  }

  async loginWithEmail(input: EmailLoginInput): Promise<AuthResponse> {
    const user = await userRepository.findByEmail(input.email);

    if (!user || !user.passwordHash) {
      throw new AppError("Invalid credentials", 401);
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new AppError("User account is not active", 403);
    }

    const passwordMatches = await compareHash(input.password, user.passwordHash);

    if (!passwordMatches) {
      throw new AppError("Invalid credentials", 401);
    }

    const updatedUser = await userRepository.update(user.id, {
      lastLoginAt: new Date()
    });

    const tokens = generateTokenPair({ sub: updatedUser.id, role: updatedUser.role });
    return {
      ...tokens,
      user: toUserProfile(updatedUser)
    };
  }

  async sendOtp(input: SendOtpInput) {
    // TODO: Add rate limiting before this handler is exposed publicly at scale.
    const otp = generateOtp();
    const otpHash = await hashValue(otp);

    await prisma.otpVerification.create({
      data: {
        mobileNumber: input.mobileNumber,
        otpHash,
        purpose: input.purpose,
        expiresAt: getOtpExpiryDate()
      }
    });

    // TODO: Integrate SMS provider such as AWS SNS or Twilio and remove OTP from production responses.
    return env.NODE_ENV === "production" ? {} : { otp };
  }

  async verifyOtp(input: VerifyOtpInput): Promise<AuthResponse> {
    const otpVerification = await prisma.otpVerification.findFirst({
      where: {
        mobileNumber: input.mobileNumber,
        isUsed: false
      },
      orderBy: { createdAt: "desc" }
    });

    if (!otpVerification) {
      throw new AppError("Invalid OTP", 401);
    }

    if (otpVerification.attemptCount >= env.OTP_MAX_ATTEMPTS) {
      throw new AppError("Maximum OTP attempts exceeded", 429);
    }

    if (otpVerification.expiresAt.getTime() < Date.now()) {
      throw new AppError("OTP has expired", 401);
    }

    const otpMatches = await compareHash(input.otp, otpVerification.otpHash);

    if (!otpMatches) {
      await prisma.otpVerification.update({
        where: { id: otpVerification.id },
        data: { attemptCount: { increment: 1 } }
      });
      throw new AppError("Invalid OTP", 401);
    }

    const user = await prisma.$transaction(async (tx) => {
      await tx.otpVerification.update({
        where: { id: otpVerification.id },
        data: { isUsed: true }
      });

      const existingUser = await tx.user.findUnique({
        where: { mobileNumber: input.mobileNumber }
      });

      if (existingUser) {
        if (existingUser.status !== UserStatus.ACTIVE) {
          throw new AppError("User account is not active", 403);
        }

        return tx.user.update({
          where: { id: existingUser.id },
          data: {
            fullName: existingUser.fullName ?? input.fullName,
            isMobileVerified: true,
            lastLoginAt: new Date()
          }
        });
      }

      return tx.user.create({
        data: {
          mobileNumber: input.mobileNumber,
          fullName: input.fullName,
          authProvider: AuthProvider.MOBILE_OTP,
          isMobileVerified: true,
          lastLoginAt: new Date()
        }
      });
    });

    const tokens = generateTokenPair({ sub: user.id, role: user.role });
    return {
      ...tokens,
      user: toUserProfile(user)
    };
  }

  async refreshAccessToken(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);
    const user = await userRepository.findActiveById(payload.sub);

    if (!user) {
      throw new AppError("Unauthorized", 401);
    }

    return {
      accessToken: generateAccessToken({ sub: user.id, role: user.role })
    };
  }

  private async buildAuthResponse(userId: string): Promise<AuthResponse> {
    const user = await userRepository.findById(userId);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    const tokens = generateTokenPair({ sub: user.id, role: user.role });
    return {
      ...tokens,
      user: toUserProfile(user)
    };
  }
}

export const authService = new AuthService();
