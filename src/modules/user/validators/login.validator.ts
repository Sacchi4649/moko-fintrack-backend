import { z } from "zod";

export const loginValidator = z.object({
  username: z
    .string()
    .min(1, "Username wajib diisi")
    .min(6, "Username minimal 6 karakter")
    .regex(
      /^[a-zA-Z0-9._]+$/,
      "Username hanya boleh berisi huruf, angka, titik (.) dan underscore (_)",
    )
    .refine(
      (val) => /^[a-zA-Z0-9_]/.test(val),
      "Username harus diawali huruf, angka, atau underscore (_)",
    )
    .refine(
      (val) => !val.startsWith("."),
      "Username tidak boleh diawali dengan titik (.)",
    )
    .refine(
      (val) => !val.endsWith(".") && !val.endsWith("_"),
      "Username tidak boleh diakhiri dengan titik (.) atau underscore (_)",
    ),
  password: z
    .string()
    .min(1, "Password wajib diisi")
    .min(6, "Password minimal 6 karakter"),
});
