import { UserRepositoryFactory } from "../repositories/UserRepositoryFactory";
import { Prisma } from "@prisma/client";
import {
  passwordEncryption,
  passwordValidation,
} from "../../../utils/passwordHandler";

const userRepository = UserRepositoryFactory.getCurrentRepository();

export const updateUserUseCase = async (
  id: string,
  data: Prisma.UserUpdateInput
) => {
  const user = await userRepository.findById(id);

  if (!user) {
    throw {
      message: "Data pengguna tidak ditemukan!",
      name: "NotFoundError",
    };
  }

  if (data.username) {
    const existingUsername = await userRepository.findByUsername(
      data.username as string
    );
    if (existingUsername && existingUsername.id !== id) {
      throw {
        message: "Username sudah digunakan, silahkan pilih username lain!",
        name: "BadRequestError",
      };
    }
  }

  if (data.password) {
    const userWithPassword = await userRepository.findPassword(id);

    if (!userWithPassword) {
      throw {
        message: "Data pengguna tidak ditemukan!",
        name: "NotFoundError",
      };
    }

    if (
      await passwordValidation(
        data.password as string,
        userWithPassword.password
      )
    ) {
      throw {
        message: "Password baru tidak boleh sama dengan password lama!",
        name: "BadRequestError",
      };
    }

    data.password = passwordEncryption(data.password as string);
  }

  return await userRepository.update(id, data);
};
