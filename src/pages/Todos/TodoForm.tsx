import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@mui/material";
import { PenLine } from "lucide-react";
import FormTextField from "@/components/common/FormTextField/FormTextField";
import SelectField from "@/components/common/SelectField/SelectField";
import { todoSchema, type TodoFormData } from "@/utils/todoValidation";
import type { Todo } from "@/types/todo.types";

const priorityOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

type TodoFormProps = {
  onSubmit: (data: TodoFormData) => void;
  onCancel: () => void;
  initialData?: Todo | null;
};

// The first line of the sheet: write a new task, or rewrite the one being edited.
// On phones it docks to the bottom of the screen, under the thumb.
export default function TodoForm({
  onSubmit,
  onCancel,
  initialData,
}: TodoFormProps) {
  const { control, handleSubmit, reset, setFocus } = useForm<TodoFormData>({
    resolver: yupResolver(todoSchema),
    defaultValues: { title: "", priority: "low" },
  });

  useEffect(() => {
    reset({
      title: initialData?.title ?? "",
      priority: initialData?.priority ?? "low",
    });
    // also scrolls back up when the edited task is far down the list
    if (initialData) setFocus("title");
  }, [initialData, reset, setFocus]);

  const onFormSubmit = (data: TodoFormData) => {
    onSubmit(data);
    if (!initialData) reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      noValidate
      className="ruled max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-10 max-sm:border-t max-sm:border-b-0 max-sm:border-rule max-sm:bg-white max-sm:shadow-[0_-4px_16px_rgb(23_25_30/0.08)]"
    >
      <div className="gutter pt-5 text-pen max-sm:hidden">
        <PenLine size={18} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="flex min-w-0 flex-1 items-start gap-2 p-3 max-sm:flex-wrap">
        {/* editing needs Save and Cancel, so on phones the text gets its own row */}
        <div
          className={`min-w-0 flex-1 ${initialData ? "max-sm:basis-full" : ""}`}
        >
          <FormTextField
            name="title"
            control={control}
            label={initialData ? "Edit task" : "Add a task"}
            autoComplete="off"
          />
        </div>
        <div className="w-24 sm:w-28">
          <SelectField
            name="priority"
            control={control}
            label="Priority"
            options={priorityOptions}
          />
        </div>
        <Button type="submit" variant="contained">
          {initialData ? (
            "Save"
          ) : (
            <span>
              Add<span className="max-sm:hidden"> task</span>
            </span>
          )}
        </Button>
        {initialData && (
          <Button color="inherit" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
