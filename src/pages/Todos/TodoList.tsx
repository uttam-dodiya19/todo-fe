import { Checkbox, IconButton, Tooltip } from "@mui/material";
import { Pencil, Trash2 } from "lucide-react";
import Mark from "@/components/Mark";
import TodoListSkeleton from "@/components/skeleton/TodoListSkeleton";
import type { Todo } from "@/types/todo.types";

type TodoListProps = {
  todos: Todo[];
  loading: boolean;
  editingId?: string;
  emptyMessage: string;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (todo: Todo) => void;
};

const priorityLabel = { low: "Low", medium: "Medium", high: "High" } as const;

export default function TodoList({
  todos,
  loading,
  editingId,
  emptyMessage,
  onEdit,
  onDelete,
  onToggleComplete,
}: TodoListProps) {
  // Refetches keep the current rows on screen, so a tick never blinks the list.
  if (loading && todos.length === 0) return <TodoListSkeleton />;

  if (todos.length === 0) {
    return (
      <div className="ruled">
        <div className="gutter" />
        <p className="px-4 py-10 text-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <ul
      aria-label="Tasks"
      aria-busy={loading}
      className={loading ? "opacity-60 transition-opacity delay-300" : ""}
    >
      {todos.map((todo) => (
        <li
          key={todo._id}
          className={`ruled ${todo._id === editingId ? "bg-pen/5" : ""}`}
        >
          <div className="gutter items-center">
            <Checkbox
              checked={todo.completed}
              onChange={() => onToggleComplete(todo)}
              icon={<Mark />}
              checkedIcon={<Mark checked />}
              slotProps={{ input: { "aria-label": `Done: ${todo.title}` } }}
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-x-4 gap-y-1 py-3 pl-4 sm:flex-row sm:items-center sm:justify-start">
            <p className="min-w-0 flex-1 wrap-anywhere">
              <span
                className={
                  todo.priority === "high" && !todo.completed ? "highlight" : ""
                }
              >
                <span className="strike" data-done={todo.completed}>
                  {todo.title}
                </span>
              </span>
            </p>
            <span className="text-sm text-muted sm:w-16">
              {priorityLabel[todo.priority]}
            </span>
          </div>
          <div className="flex items-center pr-2">
            <Tooltip title="Edit">
              <IconButton
                aria-label={`Edit: ${todo.title}`}
                onClick={() => onEdit(todo)}
              >
                <Pencil size={16} strokeWidth={1.5} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton
                aria-label={`Delete: ${todo.title}`}
                onClick={() => onDelete(todo._id)}
                sx={{ "&:hover": { color: "error.main" } }}
              >
                <Trash2 size={16} strokeWidth={1.5} />
              </IconButton>
            </Tooltip>
          </div>
        </li>
      ))}
    </ul>
  );
}
