import { UserRepositoryFactory } from "../repositories/UserRepositoryFactory";

const userRepository = UserRepositoryFactory.getCurrentRepository();

export const deleteUserUseCase = async (id: string, userId: string) => {
  if (id === userId) {
    throw {
      message: "Anda tidak dapat menghapus diri sendiri!",
      name: "BadRequestError",
    };
  }
  const user = await userRepository.findById(id);
  if (!user) {
    throw {
      message: "Data pengguna tidak ditemukan atau sudah dihapus!",
      name: "NotFoundError",
    };
  }
  return await userRepository.delete(id, userId);
};
