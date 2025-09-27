import { UserRepositoryFactory } from "../repositories/UserRepositoryFactory";
import { passwordValidation } from "../../../utils/passwordHandler";
import { generateToken } from "../../../utils/jwtHandler";
import { LoginPayload } from "../user.types";

const userRepository = UserRepositoryFactory.getCurrentRepository();

export const loginUseCase = async (input: LoginPayload) => {
  const { username, password } = input;
  const user = await userRepository.findByUsername(username);

  if (!user) {
    throw {
      name: "UnauthorizedError",
      message: "Username atau password salah.",
    };
  }

  const isPasswordValid = await passwordValidation(password, user.password);
  if (!isPasswordValid) {
    throw {
      name: "UnauthorizedError",
      message: "Username atau password salah.",
    };
  }
  const token = generateToken({ id: user.id, username: user.username }, "1d");

  return token;
};
