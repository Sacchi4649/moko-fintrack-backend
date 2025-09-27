import { Request } from "express";

export const APP_REQUEST_HASH_ID_KEY = "App-Request-Hash-Id";

export const validateHashIdempotent = (req: Request) => {
  const hashId = req.header(APP_REQUEST_HASH_ID_KEY);

  if (!hashId) {
    throw {
      name: "BadRequestError",
      message:
        "Header App-Request-Hash-Id wajib dikirim untuk mencegah duplicate request",
    };
  }

  // Additional validation can be added here
  // For example, checking if hashId is in correct format (ULID)
  if (hashId.length !== 26) {
    throw {
      name: "BadRequestError",
      message: "App-Request-Hash-Id harus berupa ULID yang valid (26 karakter)",
    };
  }
};
