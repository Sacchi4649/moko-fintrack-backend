import { z } from "zod";

export const changePasswordValidator = z.object({
  oldPassword: z.string().min(6, "Password lama minimal 6 karakter"),
  newPassword: z.string().min(6, "Password baru minimal 6 karakter"),
});
