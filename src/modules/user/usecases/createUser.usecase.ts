import { Prisma } from "@prisma/client";
import { passwordEncryption } from "../../../utils/passwordHandler";
import userRepository from "../user.repository";

export const createUserUseCase = async (data: Prisma.UserCreateInput) => {
  const user = await userRepository.findByUsername(data.username);
  if (user) {
    throw {
      name: "ConflictError",
      message: "Username sudah digunakan!",
    };
  }
  data.password = await passwordEncryption(data.password);
  return await userRepository.create(data);
};
