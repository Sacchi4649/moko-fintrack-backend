import { z } from "zod";
import { Request, Response, NextFunction } from "express";

const updateUserSchema = z
  .object({
    username: z
      .string()
      .min(6, "Username minimal 6 karakter")
      .regex(
        /^[a-zA-Z0-9._]+$/,
        "Username hanya boleh berisi huruf, angka, titik (.) dan underscore (_)"
      )
      .refine(
        (val) => /^[a-zA-Z0-9_]/.test(val),
        "Username harus diawali huruf, angka, atau underscore (_)"
      )
      .refine(
        (val) => !val.startsWith("."),
        "Username tidak boleh diawali dengan titik (.)"
      )
      .refine(
        (val) => !val.endsWith(".") && !val.endsWith("_"),
        "Username tidak boleh diakhiri dengan titik (.) atau underscore (_)"
      )
      .optional(),
    password: z.string().min(6, "Password minimal 6 karakter").optional(),
    name: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email("Format email tidak valid").optional(),
    avatar: z.string().optional(),
    avatarReffId: z.string().optional(),
    avatarReffType: z.string().optional(),
  })
  .strict();

export const updateUserValidator = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validatedData = updateUserSchema.parse(req.body);
    req.body = validatedData;
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      });
    }
    next(error);
  }
};
