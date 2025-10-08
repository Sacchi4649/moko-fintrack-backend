import { User } from "../../domain/entities/User";
import { BaseMapper } from "../../../../shared/infrastructure/mappers/IMapper";

/**
 * User Mapper - Converts between Domain Entity and Prisma Model
 * This is where the conversion logic lives
 * When changing ORM, only this mapper needs to be updated
 */

// Prisma User Model (raw data from database)
export interface PrismaUser {
  id: string;
  username: string;
  password: string;
  name?: string | null;
  phone?: string | null;
  email?: string | null;
  avatar?: string | null;
  avatarReffId?: string | null;
  avatarReffType?: string | null;
  createdAt: Date;
  createdBy?: string | null;
  updatedAt?: Date | null;
  updatedBy?: string | null;
  deletedAt?: Date | null;
  deletedBy?: string | null;
  requestHashId?: string | null;
}

export class UserMapper extends BaseMapper<User, PrismaUser> {
  /**
   * Convert Prisma model to Domain entity
   */
  toDomain(prismaUser: PrismaUser): User {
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

  /**
   * Convert Domain entity to Prisma model
   */
  toRaw(user: User): PrismaUser {
    return {
      id: user.id,
      username: user.username,
      password: user.password,
      name: user.name,
      phone: user.phone,
      email: user.email,
      avatar: user.avatar,
      avatarReffId: user.avatarReffId,
      avatarReffType: user.avatarReffType,
      createdAt: user.createdAt,
      createdBy: user.createdBy,
      updatedAt: user.updatedAt,
      updatedBy: user.updatedBy,
      deletedAt: user.deletedAt,
      deletedBy: user.deletedBy,
      requestHashId: user.requestHashId,
    };
  }

  /**
   * Convert partial Domain entity to partial Prisma model
   */
  toRawPartial(user: Partial<User>): Partial<PrismaUser> {
    const raw: Partial<PrismaUser> = {};

    if (user.id !== undefined) raw.id = user.id;
    if (user.username !== undefined) raw.username = user.username;
    if (user.password !== undefined) raw.password = user.password;
    if (user.name !== undefined) raw.name = user.name;
    if (user.phone !== undefined) raw.phone = user.phone;
    if (user.email !== undefined) raw.email = user.email;
    if (user.avatar !== undefined) raw.avatar = user.avatar;
    if (user.avatarReffId !== undefined) raw.avatarReffId = user.avatarReffId;
    if (user.avatarReffType !== undefined)
      raw.avatarReffType = user.avatarReffType;
    if (user.createdAt !== undefined) raw.createdAt = user.createdAt;
    if (user.createdBy !== undefined) raw.createdBy = user.createdBy;
    if (user.updatedAt !== undefined) raw.updatedAt = user.updatedAt;
    if (user.updatedBy !== undefined) raw.updatedBy = user.updatedBy;
    if (user.deletedAt !== undefined) raw.deletedAt = user.deletedAt;
    if (user.deletedBy !== undefined) raw.deletedBy = user.deletedBy;
    if (user.requestHashId !== undefined)
      raw.requestHashId = user.requestHashId;

    return raw;
  }
}
