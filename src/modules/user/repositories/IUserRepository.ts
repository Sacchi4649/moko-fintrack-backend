import { User } from "../User.entity";
import { IExtendedRepository } from "../../../libs/database/repositories/IBaseRepository";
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

// UserRepository extends IExtendedRepository untuk operasi CRUD standar + operasi tambahan
export interface IUserRepository
  extends IExtendedRepository<
    User,
    CreateUserData,
    UpdateUserData,
    UserFilters
  > {
  // User-specific methods
  findByUsername(username: string): Promise<User | null>;
  findPassword(id: string): Promise<{ password: string } | null>;
}
