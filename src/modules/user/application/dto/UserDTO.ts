/**
 * Data Transfer Objects for Application Layer
 * These define the contract between presentation and application layers
 */

export interface RegisterUserDTO {
  username: string;
  password: string;
  name?: string;
  phone?: string;
  email?: string;
  avatar?: string;
  avatarReffId?: string;
  avatarReffType?: string;
  requestHashId?: string;
}

export interface LoginUserDTO {
  username: string;
  password: string;
}

export interface UpdateUserDTO {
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

export interface ChangePasswordDTO {
  oldPassword: string;
  newPassword: string;
  updatedBy?: string;
}

export interface UserResponseDTO {
  id: string;
  username: string;
  name?: string | null;
  phone?: string | null;
  email?: string | null;
  avatar?: string | null;
  createdAt: Date;
  createdBy?: string | null;
  updatedAt?: Date | null;
  updatedBy?: string | null;
}

export interface UserListResponseDTO {
  data: UserResponseDTO[];
  pagination: {
    page: number;
    limit: number;
    pageCount: number;
    total: number;
  };
}

export interface LoginResponseDTO {
  token: string;
}

// Parameter types for use cases
export interface ChangePasswordParams {
  id: string;
  dto: ChangePasswordDTO;
}

export interface UpdateUserParams {
  id: string;
  dto: UpdateUserDTO;
}

export interface DeleteUserParams {
  id: string;
  deletedBy: string;
}

export interface GetAllUsersParams {
  page: number;
  limit: number;
  sortField?: string;
  sortOrder?: "asc" | "desc";
  filters?: {
    username?: string;
    name?: string;
    phone?: string;
    email?: string;
  };
}
