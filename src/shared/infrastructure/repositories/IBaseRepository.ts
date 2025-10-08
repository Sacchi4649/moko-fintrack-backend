import {
  IPagination,
  PaginatedResponse,
} from "../../../types/pagination.types";

/**
 * Base Repository Interface with Generic Type Inference
 * T = Domain Entity
 * CreateData = Data for creating entity
 * UpdateData = Data for updating entity
 * Filters = Filters for querying
 */
export interface IBaseRepository<
  T,
  CreateData,
  UpdateData,
  Filters = Record<string, any>
> {
  // Create operations
  create(data: CreateData): Promise<T>;
  createOrUpdate(data: CreateData & { requestHashId?: string }): Promise<T>;

  // Read operations
  findById(id: string): Promise<T | null>;
  findAll(
    params: IPagination & { filters?: Filters }
  ): Promise<PaginatedResponse<T>>;
  count(filters?: Filters): Promise<number>;

  // Update operations
  update(id: string, data: UpdateData): Promise<T>;

  // Delete operations
  softDelete(id: string, deletedBy: string): Promise<void>;
  destroy(id: string): Promise<void>;

  // Utility operations
  exists(id: string): Promise<boolean>;
}

/**
 * Base Repository Implementation
 * This is the core template that can be extended for any ORM
 * Generic types are inferred automatically
 */
export abstract class BaseRepository<
  T,
  CreateData,
  UpdateData,
  Filters,
  RawEntity
> implements IBaseRepository<T, CreateData, UpdateData, Filters>
{
  // Abstract methods that must be implemented by concrete repositories
  protected abstract mapToEntity(raw: RawEntity): T;
  protected abstract mapFromEntity(entity: Partial<T>): Partial<RawEntity>;
  protected abstract buildWhereClause(filters?: Filters): any;
  protected abstract buildOrderByClause(
    sortField: string,
    sortOrder: string
  ): any;

  // Template methods - implemented in base class
  abstract create(data: CreateData): Promise<T>;
  abstract createOrUpdate(
    data: CreateData & { requestHashId?: string }
  ): Promise<T>;
  abstract findById(id: string): Promise<T | null>;
  abstract findAll(
    params: IPagination & { filters?: Filters }
  ): Promise<PaginatedResponse<T>>;
  abstract count(filters?: Filters): Promise<number>;
  abstract update(id: string, data: UpdateData): Promise<T>;
  abstract softDelete(id: string, deletedBy: string): Promise<void>;
  abstract destroy(id: string): Promise<void>;
  abstract exists(id: string): Promise<boolean>;
}
