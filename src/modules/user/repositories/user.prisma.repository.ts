import { Prisma } from "@prisma/client";
import {
  IUserRepository,
  CreateUserData,
  UpdateUserData,
  UserFilters,
} from "./IUserRepository";
import { User } from "../User.entity";
import { ExtendedPrismaRepository } from "../../../libs/database/repositories/ExtendedPrismaRepository";
import { DatabaseFactory } from "../../../libs/database/DatabaseFactory";
import { PrismaClient } from "../../../libs/database/prisma/PrismaClient";

export class PrismaUserRepository
  extends ExtendedPrismaRepository<
    User,
    CreateUserData,
    UpdateUserData,
    UserFilters
  >
  implements IUserRepository
{
  protected db: PrismaClient;

  constructor() {
    super("user");
    this.db = DatabaseFactory.getInstance("prisma") as PrismaClient;
  }

  // Implement abstract methods from base class
  protected mapToEntity(prismaUser: any): User {
    return {
      id: prismaUser.id,
      username: prismaUser.username,
      password: prismaUser.password,
      name: prismaUser.name,
      phone: prismaUser.phone,
      email: prismaUser.email,
      avatar: prismaUser.avatar,
      avatarReffId: prismaUser.avatarReffId,
      avatarReffType: prismaUser.avatarReffType,
      createdAt: prismaUser.createdAt,
      createdBy: prismaUser.createdBy,
      updatedAt: prismaUser.updatedAt,
      updatedBy: prismaUser.updatedBy,
      deletedAt: prismaUser.deletedAt,
      deletedBy: prismaUser.deletedBy,
      requestHashId: prismaUser.requestHashId,
    };
  }

  protected buildWhereClause(filters?: UserFilters): any {
    return this.buildDefaultWhereClause(filters || {});
  }

  protected buildOrderByClause(sortField: string, sortOrder: string): any {
    return this.buildDefaultOrderByClause(sortField, sortOrder);
  }

  // User-specific methods
  async findByUsername(username: string): Promise<User | null> {
    return this.findByUniqueField("username", username);
  }

  async findPassword(id: string): Promise<{ password: string } | null> {
    const prismaUser = await this.db.getClient().user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      select: {
        password: true,
      },
    });

    return prismaUser ? { password: prismaUser.password } : null;
  }
}
