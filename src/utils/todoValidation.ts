import * as yup from "yup";

export const todoSchema = yup.object({
  title: yup
    .string()
    .required("Title is required")
    .min(1, "Title cannot be empty"),
  priority: yup
    .string()
    .oneOf(["low", "medium", "high"] as const, "Invalid priority")
    .required("Priority is required"),
}).required();

export interface TodoFormData {
  title: string;
  priority: "low" | "medium" | "high";
}
