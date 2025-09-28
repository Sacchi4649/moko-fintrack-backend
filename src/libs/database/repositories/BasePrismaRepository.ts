import { PrismaClient } from "../prisma/PrismaClient";
import { IBaseRepository } from "./IBaseRepository";
import {
  IPagination,
  PaginatedResponse,
} from "../../../types/pagination.types";

// Abstract base class untuk Prisma repository
export abstract class BasePrismaRepository<
  T,
  CreateData,
  UpdateData,
  Filters = Record<string, any>
> implements IBaseRepository<T, CreateData, UpdateData, Filters>
{
  protected db: PrismaClient;
  protected modelName: string;

  constructor(modelName: string) {
    this.db = new PrismaClient();
    this.modelName = modelName;
  }

  // Abstract methods yang harus diimplementasi oleh child class
  protected abstract mapToEntity(prismaData: any): T;
  protected abstract buildWhereClause(filters?: Filters): any;
  protected abstract buildOrderByClause(
    sortField: string,
    sortOrder: string
  ): any;

  // Create operation
  async create(data: CreateData): Promise<T> {
    const prismaData = await (this.db as any)[this.modelName].create({
      data: this.mapCreateData(data),
    });
    return this.mapToEntity(prismaData);
  }

  // Create or Update based on requestHashId
  async createOrUpdate(
    data: CreateData & { requestHashId?: string }
  ): Promise<T> {
    if (!data.requestHashId) {
      return this.create(data);
    }

    const prismaData = await (this.db as any)
      .getClient()
      [this.modelName].upsert({
        where: { requestHashId: data.requestHashId },
        update: this.mapUpdateData(data),
        create: this.mapCreateData(data),
      });
    return this.mapToEntity(prismaData);
  }

  // Find by ID
  async findById(id: string): Promise<T | null> {
    const prismaData = await (this.db as any)
      .getClient()
      [this.modelName].findFirst({
        where: {
          id,
          deletedAt: null, // Soft delete check
        },
      });
    return prismaData ? this.mapToEntity(prismaData) : null;
  }

  // Find all with pagination
  async findAll(
    params: IPagination & { filters?: Filters }
  ): Promise<PaginatedResponse<T>> {
    const {
      page,
      limit,
      sortField = "id",
      sortOrder = "desc",
      filters,
    } = params;
    const offset = (page - 1) * limit;

    const where = {
      ...this.buildWhereClause(filters || ({} as any)),
      deletedAt: null, // Soft delete check
    };

    const orderBy = this.buildOrderByClause(sortField, sortOrder);

    const [data, total] = await Promise.all([
      (this.db as any).getClient()[this.modelName].findMany({
        where,
        orderBy,
        skip: offset,
        take: limit,
      }),
      this.count(filters),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: data.map((item: any) => this.mapToEntity(item)),
      pagination: {
        page,
        limit,
        pageCount,
        total,
      },
    };
  }

  // Count records
  async count(filters?: Filters): Promise<number> {
    const where = {
      ...this.buildWhereClause(filters || ({} as any)),
      deletedAt: null, // Soft delete check
    };

    return (this.db as any).getClient()[this.modelName].count({
      where,
    });
  }

  // Update operation
  async update(id: string, data: UpdateData): Promise<T> {
    const prismaData = await (this.db as any)
      .getClient()
      [this.modelName].update({
        where: { id },
        data: this.mapUpdateData(data),
      });
    return this.mapToEntity(prismaData);
  }

  // Soft delete
  async softDelete(id: string, deletedBy: string): Promise<void> {
    await (this.db as any).getClient()[this.modelName].update({
      where: { id },
      data: {
        deletedAt: new Date(),
        deletedBy,
      },
    });
  }

  // Hard delete (destroy)
  async destroy(id: string): Promise<void> {
    await (this.db as any).getClient()[this.modelName].delete({
      where: { id },
    });
  }

  // Helper methods untuk mapping data
  protected mapCreateData(data: CreateData): any {
    return data;
  }

  protected mapUpdateData(
    data: UpdateData | (CreateData & { requestHashId?: string })
  ): any {
    return data;
  }

  // Helper method untuk build where clause dengan filters
  protected buildDefaultWhereClause(filters: any): any {
    const where: any = {};

    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== "") {
        if (Array.isArray(value)) {
          where[key] = { in: value };
        } else if (typeof value === "string") {
          where[key] = {
            contains: value,
            mode: "insensitive",
          };
        } else {
          where[key] = value;
        }
      }
    }

    return where;
  }

  // Helper method untuk build order by clause
  protected buildDefaultOrderByClause(
    sortField: string,
    sortOrder: string
  ): any {
    const orderBy: any = {};
    orderBy[sortField] = sortOrder;
    return orderBy;
  }
}
