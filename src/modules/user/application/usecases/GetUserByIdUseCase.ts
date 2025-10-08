import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { UseCase } from "../../../../shared/application/UseCase";

/**
 * Get User By ID Use Case
 * Contains business logic for retrieving a specific user
 */
export class GetUserByIdUseCase implements UseCase<User, string> {
  constructor(private readonly userRepository: IUserRepository) {}

  async call(params: string): Promise<User> {
    // Business Rule: User must exist
    const user = await this.userRepository.findById(params);
    if (!user) {
      throw new Error("Data pengguna tidak ditemukan!");
    }

    return user;
  }
}
