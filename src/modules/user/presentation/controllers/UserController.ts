import { Request, Response, NextFunction } from "express";
import { RegisterUserUseCase } from "../../application/usecases/RegisterUserUseCase";
import { LoginUserUseCase } from "../../application/usecases/LoginUserUseCase";
import { GetAllUsersUseCase } from "../../application/usecases/GetAllUsersUseCase";
import { GetUserByIdUseCase } from "../../application/usecases/GetUserByIdUseCase";
import { UpdateUserUseCase } from "../../application/usecases/UpdateUserUseCase";
import { ChangePasswordUseCase } from "../../application/usecases/ChangePasswordUseCase";
import { DeleteUserUseCase } from "../../application/usecases/DeleteUserUseCase";
import { UserRepositoryFactory } from "../../infrastructure/factories/UserRepositoryFactory";
import {
  RegisterUserDTO,
  LoginUserDTO,
  UpdateUserDTO,
  ChangePasswordDTO,
  UserResponseDTO,
} from "../../application/dto/UserDTO";
import { User } from "../../domain/entities/User";
import { AuthenticatedRequest } from "../../../../middlewares/authentication";
import {
  getFiltersFromQuery,
  getPaginationAndSortingParams,
} from "../../../../utils/paginateUtil";
import {
  APP_REQUEST_HASH_ID_KEY,
  validateHashIdempotent,
} from "../../../../utils/validateHashIdempotent";

/**
 * User Controller - Presentation Layer
 * Handles HTTP requests and responses
 * Delegates business logic to use cases
 * No business logic here - only request/response handling
 */
export class UserController {
  private registerUserUseCase: RegisterUserUseCase;
  private loginUserUseCase: LoginUserUseCase;
  private getAllUsersUseCase: GetAllUsersUseCase;
  private getUserByIdUseCase: GetUserByIdUseCase;
  private updateUserUseCase: UpdateUserUseCase;
  private changePasswordUseCase: ChangePasswordUseCase;
  private deleteUserUseCase: DeleteUserUseCase;

  constructor() {
    const userRepository = UserRepositoryFactory.getCurrentRepository();

    // Dependency injection - use cases depend on repository interface
    this.registerUserUseCase = new RegisterUserUseCase(userRepository);
    this.loginUserUseCase = new LoginUserUseCase(userRepository);
    this.getAllUsersUseCase = new GetAllUsersUseCase(userRepository);
    this.getUserByIdUseCase = new GetUserByIdUseCase(userRepository);
    this.updateUserUseCase = new UpdateUserUseCase(userRepository);
    this.changePasswordUseCase = new ChangePasswordUseCase(userRepository);
    this.deleteUserUseCase = new DeleteUserUseCase(userRepository);
  }

  // Helper method to convert domain entity to response DTO
  private toResponseDTO(user: User): UserResponseDTO {
    return {
      id: user.id,
      username: user.username,
      name: user.name,
      phone: user.phone,
      email: user.email,
      avatar: user.avatar,
      createdAt: user.createdAt,
      createdBy: user.createdBy,
      updatedAt: user.updatedAt,
      updatedBy: user.updatedBy,
    };
  }

  // Helper method for safe profile (no sensitive data)
  private toSafeResponseDTO(user: User): UserResponseDTO {
    return {
      id: user.id,
      username: user.username,
      name: user.name,
      phone: user.phone,
      email: user.email,
      avatar: user.avatar,
      createdAt: user.createdAt,
      createdBy: undefined, // Hide who created
      updatedAt: user.updatedAt,
      updatedBy: undefined, // Hide who updated
    };
  }

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      validateHashIdempotent(req);

      const dto: RegisterUserDTO = {
        ...req.body,
        requestHashId: req.header(APP_REQUEST_HASH_ID_KEY) ?? undefined,
      };

      const user = await this.registerUserUseCase.execute(dto);

      return res.status(201).json({
        success: true,
        message: "Registrasi berhasil!",
        data: this.toResponseDTO(user),
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto: LoginUserDTO = {
        username: req.body.username,
        password: req.body.password,
      };

      const token = await this.loginUserUseCase.execute(dto);

      return res.status(200).json({
        success: true,
        message: "Login berhasil!",
        data: { token },
      });
    } catch (error) {
      next(error);
    }
  };

  getUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page, limit, sortField, sortOrder } =
        getPaginationAndSortingParams(req);
      const filters = getFiltersFromQuery(req);

      const result = await this.getAllUsersUseCase.execute({
        page,
        limit,
        sortField,
        sortOrder,
        filters,
      });

      return res.status(200).json({
        success: true,
        message: "Seluruh data pengguna berhasil diambil!",
        data: result.data.map((user) => this.toSafeResponseDTO(user)),
        meta: { pagination: result.pagination },
      });
    } catch (error) {
      next(error);
    }
  };

  getUserById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.getUserByIdUseCase.execute(String(req.params.id));

      return res.status(200).json({
        success: true,
        message: "Data pengguna ditemukan!",
        data: this.toSafeResponseDTO(user),
      });
    } catch (error) {
      next(error);
    }
  };

  createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      validateHashIdempotent(req);

      const dto: RegisterUserDTO = {
        ...req.body,
        requestHashId: req.header(APP_REQUEST_HASH_ID_KEY) ?? undefined,
        createdBy: (req as AuthenticatedRequest).user?.id,
      };

      const user = await this.registerUserUseCase.execute(dto);

      return res.status(201).json({
        success: true,
        message: "Data pengguna baru berhasil dibuat!",
        data: this.toResponseDTO(user),
      });
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto: UpdateUserDTO = {
        ...req.body,
        updatedBy: (req as AuthenticatedRequest).user?.id,
      };

      const user = await this.updateUserUseCase.execute(
        String(req.params.id),
        dto
      );

      return res.status(200).json({
        success: true,
        message: "Data pengguna berhasil diperbarui!",
        data: this.toResponseDTO(user),
      });
    } catch (error) {
      next(error);
    }
  };

  changePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dto: ChangePasswordDTO = {
        oldPassword: req.body.oldPassword,
        newPassword: req.body.newPassword,
        updatedBy: (req as AuthenticatedRequest).user?.id,
      };

      const user = await this.changePasswordUseCase.execute(
        String(req.params.id),
        dto
      );

      return res.status(200).json({
        success: true,
        message: "Password berhasil diperbarui!",
        data: this.toResponseDTO(user),
      });
    } catch (error) {
      next(error);
    }
  };

  deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.deleteUserUseCase.execute(
        String(req.params.id),
        (req as AuthenticatedRequest).user?.id as string
      );

      res.status(200).json({
        success: true,
        message: "Data pengguna berhasil dihapus!",
        data: null,
      });
    } catch (error) {
      next(error);
    }
  };
}
