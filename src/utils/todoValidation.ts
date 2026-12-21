import * as yup from "yup";

export const todoSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Write the task first")
    .min(3, "Use at least 3 characters"),
  priority: yup
    .string()
    .oneOf(["low", "medium", "high"] as const, "Invalid priority")
    .required("Priority is required"),
}).required();

export interface TodoFormData {
  title: string;
  priority: "low" | "medium" | "high";
}
