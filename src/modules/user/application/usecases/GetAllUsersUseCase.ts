import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { PaginatedResponse } from "../../../../types/pagination.types";
import { GetAllUsersParams } from "../dto/UserDTO";
import { UseCase } from "../../../../shared/application/UseCase";

/**
 * Get All Users Use Case
 * Contains business logic for retrieving paginated user list
 */
export class GetAllUsersUseCase
  implements UseCase<PaginatedResponse<User>, GetAllUsersParams>
{
  constructor(private readonly userRepository: IUserRepository) {}

  async call(params: GetAllUsersParams): Promise<PaginatedResponse<User>> {
    // Business Rule: Pagination parameters are required
    if (!params.page || !params.limit) {
      throw new Error("Page dan limit harus diisi untuk pagination");
    }

    // Business Rule: Retrieve users with pagination and filters
    return await this.userRepository.findAll(params);
  }
}
