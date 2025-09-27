import bcrypt from "bcrypt";

export const passwordEncryption = (password: string) => {
  return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

export const passwordValidation = async (
  password: string,
  encryptedPassword: string
) => {
  return bcrypt.compare(password, encryptedPassword);
};
