import userRepository from "../user.repository";

export const getUserByIdUseCase = async (id: string) => {
  if (!(await userRepository.findById(id))) {
    throw { message: "Data pengguna tidak ditemukan!", name: "NotFoundError" };
  }
  return await userRepository.findById(id);
};
