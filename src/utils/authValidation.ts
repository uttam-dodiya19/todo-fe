import * as z from "zod";

// The string given to z.string() is the message for a missing field.
const email = z
  .string("Email is required")
  .trim()
  .min(1, "Email is required")
  .regex(z.regexes.html5Email, "Enter a valid email");

export const loginSchema = z.object({
  email,
  password: z.string("Password is required").min(1, "Password is required"),
});

export const registerSchema = z.object({
  name: z.string("Name is required").trim().min(1, "Name is required"),
  email,
  password: z
    .string("Password is required")
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
