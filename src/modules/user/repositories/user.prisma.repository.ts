import { Prisma } from "@prisma/client";
import {
  IUserRepository,
  CreateUserData,
  UpdateUserData,
  UserFilters,
} from "./IUserRepository";
import { User } from "../User.entity";
import {
  IPagination,
  PaginatedResponse,
} from "../../../types/pagination.types";
import { DatabaseFactory } from "../../../libs/database/DatabaseFactory";
import { PrismaClient } from "../../../libs/database/prisma/PrismaClient";

export class PrismaUserRepository implements IUserRepository {
  private db: PrismaClient;

  constructor() {
    this.db = DatabaseFactory.getInstance("prisma") as PrismaClient;
  }

  private mapPrismaUserToEntity(prismaUser: any): User {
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

  async create(data: CreateUserData): Promise<User> {
    const prismaUser = await this.db.create({
      model: "user",
      data: {
        username: data.username,
        password: data.password,
        name: data.name,
        phone: data.phone,
        email: data.email,
        avatar: data.avatar,
        avatarReffId: data.avatarReffId,
        avatarReffType: data.avatarReffType,
        createdBy: data.createdBy,
        requestHashId: data.requestHashId,
      },
    });

    return this.mapPrismaUserToEntity(prismaUser);
  }

  async createOrUpdate(data: CreateUserData): Promise<User> {
    const prismaUser = await this.db.getClient().user.upsert({
      where: { requestHashId: data.requestHashId },
      update: {
        username: data.username,
        password: data.password,
        name: data.name,
        phone: data.phone,
        email: data.email,
        avatar: data.avatar,
        avatarReffId: data.avatarReffId,
        avatarReffType: data.avatarReffType,
        updatedBy: data.createdBy,
      },
      create: {
        username: data.username,
        password: data.password,
        name: data.name,
        phone: data.phone,
        email: data.email,
        avatar: data.avatar,
        avatarReffId: data.avatarReffId,
        avatarReffType: data.avatarReffType,
        createdBy: data.createdBy,
        requestHashId: data.requestHashId,
      },
    });

    return this.mapPrismaUserToEntity(prismaUser);
  }

  async findById(id: string): Promise<User | null> {
    const prismaUser = await this.db.findFirst({
      model: "user",
      where: {
        id,
        deletedAt: null,
      },
    });

    return prismaUser ? this.mapPrismaUserToEntity(prismaUser) : null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const prismaUser = await this.db.findFirst({
      model: "user",
      where: {
        username,
        deletedAt: null,
      },
    });

    return prismaUser ? this.mapPrismaUserToEntity(prismaUser) : null;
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

  async findAll(params: IPagination): Promise<PaginatedResponse<User>> {
    const {
      page,
      limit,
      sortField = "id",
      sortOrder = "desc",
      filters = {},
    } = params;
    const offset = (page - 1) * limit;

    // Build where clause
    const where: any = {
      deletedAt: null,
    };

    if (filters.username) {
      where.username = {
        contains: filters.username,
        mode: "insensitive",
      };
    }

    if (filters.name) {
      where.name = {
        contains: filters.name,
        mode: "insensitive",
      };
    }

    if (filters.phone) {
      where.phone = {
        contains: filters.phone,
        mode: "insensitive",
      };
    }

    if (filters.email) {
      where.email = {
        contains: filters.email,
        mode: "insensitive",
      };
    }

    // Build orderBy clause
    const orderBy: any = {};
    orderBy[sortField] = sortOrder;

    const [users, total] = await Promise.all([
      this.db.getClient().user.findMany({
        where,
        orderBy,
        skip: offset,
        take: limit,
      }),
      this.count(filters),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: users.map((user: any) => this.mapPrismaUserToEntity(user)),
      pagination: {
        page,
        limit,
        pageCount,
        total,
      },
    };
  }

  async count(filters: UserFilters): Promise<number> {
    const where: any = {
      deletedAt: null,
    };

    if (filters.username) {
      where.username = {
        contains: filters.username,
        mode: "insensitive",
      };
    }

    if (filters.name) {
      where.name = {
        contains: filters.name,
        mode: "insensitive",
      };
    }

    if (filters.phone) {
      where.phone = {
        contains: filters.phone,
        mode: "insensitive",
      };
    }

    if (filters.email) {
      where.email = {
        contains: filters.email,
        mode: "insensitive",
      };
    }

    return this.db.getClient().user.count({
      where,
    });
  }

  async update(id: string, data: UpdateUserData): Promise<User> {
    const prismaUser = await this.db.update({
      model: "user",
      where: { id },
      data: {
        username: data.username,
        password: data.password,
        name: data.name,
        phone: data.phone,
        email: data.email,
        avatar: data.avatar,
        avatarReffId: data.avatarReffId,
        avatarReffType: data.avatarReffType,
        updatedBy: data.updatedBy,
      },
    });

    return this.mapPrismaUserToEntity(prismaUser);
  }

  async softDelete(id: string, deletedBy: string): Promise<void> {
    await this.db.update({
      model: "user",
      where: { id },
      data: {
        deletedAt: new Date(),
        deletedBy,
      },
    });
  }
}
