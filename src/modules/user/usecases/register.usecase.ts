import { passwordEncryption } from "../../../utils/passwordHandler";
import userRepository from "../user.repository";
import { Prisma } from "@prisma/client";

export const registerUseCase = async (data: Prisma.UserCreateInput) => {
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
