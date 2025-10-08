import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { DeleteUserParams } from "../dto/UserDTO";
import { UseCase, NoParams } from "../../../../shared/application/UseCase";

/**
 * Delete User Use Case
 * Contains business logic for soft deleting a user
 */
export class DeleteUserUseCase implements UseCase<void, DeleteUserParams> {
  constructor(private readonly userRepository: IUserRepository) {}

  async call(params: DeleteUserParams): Promise<void> {
    // Business Rule: User cannot delete themselves
    if (params.id === params.deletedBy) {
      throw new Error("Anda tidak dapat menghapus diri sendiri!");
    }

    // Business Rule: User must exist
    const user = await this.userRepository.findById(params.id);
    if (!user) {
      throw new Error("Data pengguna tidak ditemukan atau sudah dihapus!");
    }

    await this.userRepository.softDelete(params.id, params.deletedBy);
  }
}
