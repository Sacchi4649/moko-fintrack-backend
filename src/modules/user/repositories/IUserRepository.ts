import { User } from "../User.entity";
import {
  IPagination,
  PaginatedResponse,
} from "../../../types/pagination.types";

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

export interface IUserRepository {
  // Create operations
  create(data: CreateUserData): Promise<User>;
  createOrUpdate(data: CreateUserData): Promise<User>;

  // Read operations
  findById(id: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  findPassword(id: string): Promise<{ password: string } | null>;
  findAll(params: IPagination): Promise<PaginatedResponse<User>>;
  count(filters: UserFilters): Promise<number>;

  // Update operations
  update(id: string, data: UpdateUserData): Promise<User>;

  // Delete operations
  softDelete(id: string, deletedBy: string): Promise<void>;
}
