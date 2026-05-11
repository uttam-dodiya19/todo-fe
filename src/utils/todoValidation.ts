import * as yup from "yup";

export const todoSchema = yup.object().shape({
  title: yup
    .string()
    .required("Title is required")
    .min(1, "Title cannot be empty"),
  priority: yup
    .string()
    .oneOf(["low", "medium", "high"], "Invalid priority")
    .required("Priority is required"),
});

export type TodoFormData = yup.InferType<typeof todoSchema>;
