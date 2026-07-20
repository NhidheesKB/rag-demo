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

