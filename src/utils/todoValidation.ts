import * as z from "zod";

export const todoSchema = z.object({
  title: z
    .string("Write the task first")
    .trim()
    .min(1, "Write the task first")
    .min(3, "Use at least 3 characters"),
  priority: z.enum(["low", "medium", "high"], {
    error: (issue) =>
      issue.input === undefined ? "Priority is required" : "Invalid priority",
  }),
});

export type TodoFormData = z.infer<typeof todoSchema>;
