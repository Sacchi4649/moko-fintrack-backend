import { z } from "zod";
import { Request, Response, NextFunction } from "express";

const changePasswordSchema = z.object({
  oldPassword: z.string().min(6, "Password lama minimal 6 karakter"),
  newPassword: z.string().min(6, "Password baru minimal 6 karakter"),
});

export const changePasswordValidator = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validatedData = changePasswordSchema.parse(req.body);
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
