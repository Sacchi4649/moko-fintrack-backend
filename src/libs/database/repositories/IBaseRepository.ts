import {
  IPagination,
  PaginatedResponse,
} from "../../../types/pagination.types";

// Base interface untuk operasi CRUD standar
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
  destroy(id: string): Promise<void>; // Hard delete
}

// Interface untuk operasi tambahan yang sering digunakan
export interface IExtendedRepository<
  T,
  CreateData,
  UpdateData,
  Filters = Record<string, any>
> extends IBaseRepository<T, CreateData, UpdateData, Filters> {
  // Additional find operations
  findByField(field: string, value: any): Promise<T | null>;
  findByFields(filters: Partial<Filters>): Promise<T[]>;

  // Bulk operations
  createMany(data: CreateData[]): Promise<T[]>;
  updateMany(ids: string[], data: Partial<UpdateData>): Promise<T[]>;
  softDeleteMany(ids: string[], deletedBy: string): Promise<void>;

  // Exists operations
  exists(id: string): Promise<boolean>;
  existsByField(field: string, value: any): Promise<boolean>;
}
