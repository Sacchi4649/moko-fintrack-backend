import { User } from "../../domain/entities/User";
import {
  IUserRepository,
  CreateUserData,
  UpdateUserData,
  UserFilters,
} from "../../domain/repositories/IUserRepository";
import { BaseRepository } from "../../../../shared/infrastructure/repositories/IBaseRepository";
import { UserMapper, PrismaUser } from "../mappers/UserMapper";
import {
  IPagination,
  PaginatedResponse,
} from "../../../../types/pagination.types";
import { PrismaClient } from "@prisma/client";

/**
 * Prisma Implementation of User Repository
 * Uses mapper to convert between domain entities and Prisma models
 * All database-specific logic is contained here
 */
export class PrismaUserRepository
  extends BaseRepository<
    User,
    CreateUserData,
    UpdateUserData,
    UserFilters,
    PrismaUser
  >
  implements IUserRepository
{
  private prisma: PrismaClient;
  private mapper: UserMapper;

  constructor() {
    super();
    this.prisma = new PrismaClient();
    this.mapper = new UserMapper();
  }

  // Mapper methods - convert between domain and raw data
  protected mapToEntity(raw: PrismaUser): User {
    return this.mapper.toDomain(raw);
  }

  protected mapFromEntity(entity: Partial<User>): Partial<PrismaUser> {
    return this.mapper.toRawPartial(entity);
  }

  // Query building methods
  protected buildWhereClause(filters?: UserFilters): any {
    const where: any = {
      deletedAt: null, // Always exclude soft-deleted records
    };

    if (filters?.username) {
      where.username = {
        contains: filters.username,
        mode: "insensitive",
      };
    }

    if (filters?.name) {
      where.name = {
        contains: filters.name,
        mode: "insensitive",
      };
    }

    if (filters?.phone) {
      where.phone = {
        contains: filters.phone,
        mode: "insensitive",
      };
    }

    if (filters?.email) {
      where.email = {
        contains: filters.email,
        mode: "insensitive",
      };
    }

    return where;
  }

  protected buildOrderByClause(sortField: string, sortOrder: string): any {
    return { [sortField]: sortOrder };
  }

  // Repository implementation
  async create(data: CreateUserData): Promise<User> {
    const rawUser = await this.prisma.user.create({
      data: data as any,
    });
    return this.mapToEntity(rawUser);
  }

  async createOrUpdate(
    data: CreateUserData & { requestHashId?: string }
  ): Promise<User> {
    if (!data.requestHashId) {
      return this.create(data);
    }

    const rawUser = await this.prisma.user.upsert({
      where: { requestHashId: data.requestHashId },
      update: data as any,
      create: data as any,
    });
    return this.mapToEntity(rawUser);
  }

  async findById(id: string): Promise<User | null> {
    const rawUser = await this.prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });
    return rawUser ? this.mapToEntity(rawUser) : null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const rawUser = await this.prisma.user.findFirst({
      where: {
        username,
        deletedAt: null,
      },
    });
    return rawUser ? this.mapToEntity(rawUser) : null;
  }

  async findPassword(id: string): Promise<{ password: string } | null> {
    const rawUser = await this.prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      select: {
        password: true,
      },
    });
    return rawUser ? { password: rawUser.password } : null;
  }

  async findAll(
    params: IPagination & { filters?: UserFilters }
  ): Promise<PaginatedResponse<User>> {
    const {
      page,
      limit,
      sortField = "id",
      sortOrder = "desc",
      filters,
    } = params;
    const offset = (page - 1) * limit;

    const where = this.buildWhereClause(filters);
    const orderBy = this.buildOrderByClause(sortField, sortOrder);

    const [rawUsers, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        orderBy,
        skip: offset,
        take: limit,
      }),
      this.count(filters),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: this.mapper.toDomainArray(rawUsers),
      pagination: {
        page,
        limit,
        pageCount,
        total,
      },
    };
  }

  async count(filters?: UserFilters): Promise<number> {
    const where = this.buildWhereClause(filters);
    return this.prisma.user.count({ where });
  }

  async update(id: string, data: UpdateUserData): Promise<User> {
    const rawUser = await this.prisma.user.update({
      where: { id },
      data: data as any,
    });
    return this.mapToEntity(rawUser);
  }

  async softDelete(id: string, deletedBy: string): Promise<void> {
    await this.prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        deletedBy,
      },
    });
  }

  async destroy(id: string): Promise<void> {
    await this.prisma.user.delete({
      where: { id },
    });
  }

  async exists(id: string): Promise<boolean> {
    const count = await this.prisma.user.count({
      where: {
        id,
        deletedAt: null,
      },
    });
    return count > 0;
  }

  async existsByUsername(username: string): Promise<boolean> {
    const count = await this.prisma.user.count({
      where: {
        username,
        deletedAt: null,
      },
    });
    return count > 0;
  }
}
