import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { RegisterUserDTO } from "../dto/UserDTO";
import { passwordEncryption } from "../../../../utils/passwordHandler";
import { UseCase } from "../../../../shared/application/UseCase";

/**
 * Register User Use Case
 * Contains pure business logic for user registration
 * No infrastructure dependencies - only domain interfaces
 */
export class RegisterUserUseCase implements UseCase<User, RegisterUserDTO> {
  constructor(private readonly userRepository: IUserRepository) {}

  async call(params: RegisterUserDTO): Promise<User> {
    // Business Rule: Username must be unique
    const existingUser = await this.userRepository.findByUsername(
      params.username
    );
    if (existingUser) {
      throw new Error("Username sudah digunakan!");
    }

    // Business Rule: Password must be encrypted
    const hashedPassword = await passwordEncryption(params.password);

    // Create user with business rules applied
    const userData = {
      ...params,
      password: hashedPassword,
    };

    return await this.userRepository.create(userData);
  }
}
