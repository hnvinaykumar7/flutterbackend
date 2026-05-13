import jwt, { SignOptions } from "jsonwebtoken";
import { UserRole } from "@prisma/client";
import { env } from "../config/env";
import { AppError } from "./errors";

export type JwtPayload = {
  sub: string;
  role: UserRole;
};

export type TokenPair = {
  accessToken: string;
  refreshToken: string;
};

const signToken = (payload: JwtPayload, secret: string, expiresIn: string): string => {
  const options: SignOptions = { expiresIn: expiresIn as SignOptions["expiresIn"] };
  return jwt.sign(payload, secret, options);
};

export const generateTokenPair = (payload: JwtPayload): TokenPair => {
  return {
    accessToken: signToken(payload, env.JWT_ACCESS_SECRET, env.JWT_ACCESS_EXPIRES_IN),
    refreshToken: signToken(payload, env.JWT_REFRESH_SECRET, env.JWT_REFRESH_EXPIRES_IN)
  };
};

export const generateAccessToken = (payload: JwtPayload): string => {
  return signToken(payload, env.JWT_ACCESS_SECRET, env.JWT_ACCESS_EXPIRES_IN);
};

export const verifyAccessToken = (token: string): JwtPayload => {
  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
    return { sub: decoded.sub, role: decoded.role };
  } catch {
    throw new AppError("Invalid or expired access token", 401);
  }
};

export const verifyRefreshToken = (token: string): JwtPayload => {
  try {
    const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as JwtPayload;
    return { sub: decoded.sub, role: decoded.role };
  } catch {
    throw new AppError("Invalid or expired refresh token", 401);
  }
};
