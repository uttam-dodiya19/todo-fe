import * as yup from "yup";

const email = yup
  .string()
  .trim()
  .required("Email is required")
  .email("Enter a valid email");

export const loginSchema = yup.object({
  email,
  password: yup.string().required("Password is required"),
});

export const registerSchema = yup.object({
  name: yup.string().trim().required("Name is required"),
  email,
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = yup.InferType<typeof loginSchema>;
export type RegisterFormData = yup.InferType<typeof registerSchema>;
