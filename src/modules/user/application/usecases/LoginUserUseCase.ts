import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { LoginUserDTO } from "../dto/UserDTO";
import { passwordValidation } from "../../../../utils/passwordHandler";
import { generateToken } from "../../../../utils/jwtHandler";
import { UseCase } from "../../../../shared/application/UseCase";

/**
 * Login User Use Case
 * Contains pure business logic for user authentication
 */
export class LoginUserUseCase implements UseCase<string, LoginUserDTO> {
  constructor(private readonly userRepository: IUserRepository) {}

  async call(params: LoginUserDTO): Promise<string> {
    // Business Rule: User must exist
    const user = await this.userRepository.findByUsername(params.username);
    if (!user) {
      throw new Error("Username atau password salah.");
    }

    // Business Rule: Password must be valid
    const isPasswordValid = await passwordValidation(
      params.password,
      user.password
    );
    if (!isPasswordValid) {
      throw new Error("Username atau password salah.");
    }

    // Business Rule: Generate JWT token for authenticated user
    const token = generateToken({ id: user.id, username: user.username }, "1d");

    return token;
  }
}
