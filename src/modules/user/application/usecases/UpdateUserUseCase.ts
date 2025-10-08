import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { UpdateUserParams } from "../dto/UserDTO";
import {
  passwordEncryption,
  passwordValidation,
} from "../../../../utils/passwordHandler";
import { UseCase } from "../../../../shared/application/UseCase";

/**
 * Update User Use Case
 * Contains business logic for updating user information
 */
export class UpdateUserUseCase implements UseCase<User, UpdateUserParams> {
  constructor(private readonly userRepository: IUserRepository) {}

  async call(params: UpdateUserParams): Promise<User> {
    // Business Rule: User must exist
    const user = await this.userRepository.findById(params.id);
    if (!user) {
      throw new Error("Data pengguna tidak ditemukan!");
    }

    // Business Rule: Username must be unique (if being updated)
    if (params.dto.username) {
      const existingUsername = await this.userRepository.findByUsername(
        params.dto.username
      );
      if (existingUsername && existingUsername.id !== params.id) {
        throw new Error(
          "Username sudah digunakan, silahkan pilih username lain!"
        );
      }
    }

    // Business Rule: New password must be different from old password
    if (params.dto.password) {
      const userWithPassword = await this.userRepository.findPassword(
        params.id
      );
      if (!userWithPassword) {
        throw new Error("Data pengguna tidak ditemukan!");
      }

      const isSamePassword = await passwordValidation(
        params.dto.password,
        userWithPassword.password
      );
      if (isSamePassword) {
        throw new Error("Password baru tidak boleh sama dengan password lama!");
      }

      // Encrypt new password
      params.dto.password = await passwordEncryption(params.dto.password);
    }

    return await this.userRepository.update(params.id, params.dto);
  }
}
