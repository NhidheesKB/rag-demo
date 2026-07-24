import z from "zod";

export const signupValidator = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string().min(8, "Password should be minimum 8 characters"),
  name: z.string().trim().min(1, 'Enter your Full Name'),
});

export const loginValidator = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string(),
});

export const paramsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const chatValidator=z.object({
  message:z.string()
})