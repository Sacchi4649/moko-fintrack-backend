import { UserRepositoryFactory } from "../repositories/UserRepositoryFactory";

const userRepository = UserRepositoryFactory.getCurrentRepository();

export const getUserByIdUseCase = async (id: string) => {
  if (!(await userRepository.findById(id))) {
    throw { message: "Data pengguna tidak ditemukan!", name: "NotFoundError" };
  }
  return await userRepository.findById(id);
};
