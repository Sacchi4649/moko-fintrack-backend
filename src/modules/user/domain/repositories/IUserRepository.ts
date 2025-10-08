import { User } from "../entities/User";
import {
  IPagination,
  PaginatedResponse,
} from "../../../../types/pagination.types";

/**
 * Domain Repository Interface - Pure business operations
 * This defines what operations are needed for User business logic
 * Implementation details are abstracted away
 */

export interface CreateUserData {
  username: string;
  password: string;
  name?: string;
  phone?: string;
  email?: string;
  avatar?: string;
  avatarReffId?: string;
  avatarReffType?: string;
  createdBy?: string;
  requestHashId?: string;
}

export interface UpdateUserData {
  username?: string;
  password?: string;
  name?: string;
  phone?: string;
  email?: string;
  avatar?: string;
  avatarReffId?: string;
  avatarReffType?: string;
  updatedBy?: string;
}

export interface UserFilters {
  username?: string;
  name?: string;
  phone?: string;
  email?: string;
}

/**
 * Pure Domain Repository Interface
 * No implementation details, only business operations
 */
export interface IUserRepository {
  // Create operations
  create(data: CreateUserData): Promise<User>;
  createOrUpdate(data: CreateUserData): Promise<User>;

  // Read operations
  findById(id: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  findPassword(id: string): Promise<{ password: string } | null>;
  findAll(
    params: IPagination & { filters?: UserFilters }
  ): Promise<PaginatedResponse<User>>;
  count(filters?: UserFilters): Promise<number>;

  // Update operations
  update(id: string, data: UpdateUserData): Promise<User>;

  // Delete operations
  softDelete(id: string, deletedBy: string): Promise<void>;
  destroy(id: string): Promise<void>;

  // Business-specific operations
  exists(id: string): Promise<boolean>;
  existsByUsername(username: string): Promise<boolean>;
}
