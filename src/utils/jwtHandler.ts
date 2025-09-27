import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

const SECRET_KEY = process.env.SECRET_KEY as string;
type ExpireTime = number | `${number}${"s" | "m" | "h" | "d"}`;

export const generateToken = (
  payload: string | object | Buffer,
  expireTime: ExpireTime,
  secretKey: string = SECRET_KEY
): string => {
  const options: SignOptions = { expiresIn: expireTime };
  return jwt.sign(payload, secretKey, options);
};

export const verifyToken = (
  token: string,
  secretKey: string = SECRET_KEY
): JwtPayload => {
  const decoded = jwt.verify(token, secretKey);

  if (typeof decoded === "string" || !("id" in decoded)) {
    throw new Error("Invalid token payload");
  }

  return decoded;
};

export const decodeToken = (
  token: string
): null | { [key: string]: any } | string => {
  return jwt.decode(token);
};
