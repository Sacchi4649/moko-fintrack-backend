import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { ChangePasswordParams } from "../dto/UserDTO";
import {
  passwordEncryption,
  passwordValidation,
} from "../../../../utils/passwordHandler";
import { UseCase } from "../../../../shared/application/UseCase";

/**
 * Change Password Use Case
 * Contains business logic for changing user password
 */
export class ChangePasswordUseCase
  implements UseCase<User, ChangePasswordParams>
{
  constructor(private readonly userRepository: IUserRepository) {}

  async call(params: ChangePasswordParams): Promise<User> {
    // Business Rule: User must exist
    const userWithPassword = await this.userRepository.findPassword(params.id);
    if (!userWithPassword) {
      throw new Error("Data user tidak ditemukan!");
    }

    // Business Rule: Old password must be correct
    const isOldPasswordValid = await passwordValidation(
      params.dto.oldPassword,
      userWithPassword.password
    );
    if (!isOldPasswordValid) {
      throw new Error("Password lama tidak sesuai!");
    }

    // Business Rule: New password must be different from old password
    const isNewPasswordSameAsOld = await passwordValidation(
      params.dto.newPassword,
      userWithPassword.password
    );
    if (isNewPasswordSameAsOld) {
      throw new Error("Password baru tidak boleh sama dengan password lama!");
    }

    // Encrypt new password
    const encryptedNewPassword = await passwordEncryption(
      params.dto.newPassword
    );

    return await this.userRepository.update(params.id, {
      password: encryptedNewPassword,
      updatedBy: params.dto.updatedBy,
    });
  }
}
