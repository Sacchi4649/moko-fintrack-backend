import {
  passwordEncryption,
  passwordValidation,
} from "../../../utils/passwordHandler";
import { UserRepositoryFactory } from "../repositories/UserRepositoryFactory";
import { ChangePasswordPayload } from "../user.types";

const userRepository = UserRepositoryFactory.getCurrentRepository();

export const updatePasswordUseCase = async (
  id: string,
  data: ChangePasswordPayload
) => {
  const user = await userRepository.findPassword(id);

  if (!user) {
    throw {
      message: "Data user tidak ditemukan!",
      name: "NotFoundError",
    };
  }

  const isOldPasswordValid = await passwordValidation(
    data.oldPassword,
    user.password
  );
  if (!isOldPasswordValid) {
    throw {
      message: "Password lama tidak sesuai!",
      name: "BadRequestError",
    };
  }

  const isNewPasswordSameAsOld = await passwordValidation(
    data.newPassword,
    user.password
  );
  if (isNewPasswordSameAsOld) {
    throw {
      message: "Password baru tidak boleh sama dengan password lama!",
      name: "BadRequestError",
    };
  }

  const encryptedNewPassword = passwordEncryption(data.newPassword);

  return await userRepository.update(id, {
    password: encryptedNewPassword,
    updatedBy: data.updatedBy,
  });
};
