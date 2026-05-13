import { UserStatus } from "@prisma/client";
import { AppError } from "../../utils/errors";
import { toUserProfile } from "./user.model";
import { UpdateMeInput } from "./user.types";
import { userRepository } from "./user.repository";

export class UserService {
  async getMe(userId: string) {
    const user = await userRepository.findActiveById(userId);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return toUserProfile(user);
  }

  async updateMe(userId: string, input: UpdateMeInput) {
    const existingUser = await userRepository.findActiveById(userId);

    if (!existingUser) {
      throw new AppError("User not found", 404);
    }

    const updatedUser = await userRepository.update(userId, {
      fullName: input.fullName
    });

    return toUserProfile(updatedUser);
  }

  async deleteMe(userId: string) {
    const existingUser = await userRepository.findActiveById(userId);

    if (!existingUser) {
      throw new AppError("User not found", 404);
    }

    const deletedUser = await userRepository.update(userId, {
      status: UserStatus.DELETED
    });

    return toUserProfile(deletedUser);
  }
}

export const userService = new UserService();
