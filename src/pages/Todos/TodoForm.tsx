import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { Plus, Save } from "lucide-react";
import FormTextField from "../../components/common/FormTextField/FormTextField";
import SelectField from "../../components/common/SelectField/SelectField";
import { todoSchema, type TodoFormData } from "../../utils/todoValidation";
import type { Todo } from "../../types/todo.types";

const priorityOptions = [
  { value: "low", label: "Low Priority" },
  { value: "medium", label: "Medium Priority" },
  { value: "high", label: "High Priority" },
];

type TodoFormProps = {
  onSubmit: (data: TodoFormData) => void;
  initialData?: Todo | null;
  isLoading?: boolean;
};

export default function TodoForm({
  onSubmit,
  initialData,
  isLoading,
}: TodoFormProps) {
  const { control, handleSubmit, reset } = useForm<TodoFormData>({
    resolver: yupResolver(todoSchema),
    defaultValues: {
      title: "",
      priority: "low",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        priority: initialData.priority,
      });
    } else {
      reset({
        title: "",
        priority: "low",
      });
    }
  }, [initialData, reset]);

  const onFormSubmit = (data: TodoFormData) => {
    onSubmit(data);
    if (!initialData) reset();
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onFormSubmit)}
      className="glass-card p-6 flex flex-col md:flex-row gap-4 items-start"
    >
      <div className="flex-1 w-full">
        <FormTextField
          name="title"
          control={control}
          label="What needs to be done?"
          autoComplete="off"
        />
      </div>
      <div className="w-full md:w-64">
        <SelectField
          name="priority"
          control={control}
          label="Priority"
          options={priorityOptions}
        />
      </div>
      <Button
        type="submit"
        variant="contained"
        disabled={isLoading}
        startIcon={initialData ? <Save size={18} /> : <Plus size={18} />}
        className="btn-primary h-14 w-full md:w-auto px-8"
        sx={{
          background: "linear-gradient(135deg, #6366f1, #a855f7) !important",
          height: "56px",
          borderRadius: "12px",
          boxShadow: "0 4px 14px 0 rgba(99, 102, 241, 0.39)",
        }}
      >
        {initialData ? "Save Changes" : "Add Task"}
      </Button>
    </Box>
  );
}
