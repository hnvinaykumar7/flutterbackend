import { Prisma, UserStatus } from "@prisma/client";
import { prisma } from "../../config/db";

export class UserRepository {
  findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  }

  findActiveById(id: string) {
    return prisma.user.findFirst({
      where: { id, status: UserStatus.ACTIVE }
    });
  }

  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  findByMobileNumber(mobileNumber: string) {
    return prisma.user.findUnique({ where: { mobileNumber } });
  }

  create(data: Prisma.UserCreateInput) {
    return prisma.user.create({ data });
  }

  update(id: string, data: Prisma.UserUpdateInput) {
    return prisma.user.update({
      where: { id },
      data
    });
  }
}

export const userRepository = new UserRepository();
