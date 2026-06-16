import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "L'email est obligatoire")
    .email("Format d'email invalide"),

  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères"),
});

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .min(2, "Le prénom doit contenir au moins 2 caractères"),

    lastName: z
      .string()
      .min(2, "Le nom doit contenir au moins 2 caractères"),

    email: z
      .string()
      .email("Format d'email invalide"),

    password: z
      .string()
      .min(6, "Le mot de passe doit contenir au moins 6 caractères"),

    confirmPassword: z.string(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Les mots de passe ne correspondent pas",
      path: ["confirmPassword"],
    }
  );

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .email("Format d'email invalide"),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, "Minimum 6 caractères"),

    confirmPassword: z.string(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Les mots de passe ne correspondent pas",
      path: ["confirmPassword"],
    }
  );