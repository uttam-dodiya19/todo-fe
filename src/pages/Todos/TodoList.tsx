import { useState } from "react";
import { Checkbox, IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import { EllipsisVertical, Pencil, Trash2 } from "lucide-react";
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
  const [menu, setMenu] = useState<{ anchor: HTMLElement; todo: Todo } | null>(
    null,
  );
  const pick = (action: (todo: Todo) => void) => () => {
    setMenu(null);
    if (menu) action(menu.todo);
  };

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
    <>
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
            <div className="flex min-w-0 flex-1 flex-col justify-center py-2 pl-3 sm:flex-row sm:items-center sm:gap-x-4 sm:pl-4">
              <p className="min-w-0 wrap-anywhere sm:flex-1">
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
              <span className="text-xs text-muted sm:w-16 sm:text-sm">
                {priorityLabel[todo.priority]}
              </span>
            </div>
            <div className="flex items-center px-1 sm:px-2">
              {/* phones: one button, so titles get the width and a stray tap can't delete */}
              <IconButton
                className="sm:hidden"
                aria-label={`More actions: ${todo.title}`}
                aria-haspopup="menu"
                onClick={(event) =>
                  setMenu({ anchor: event.currentTarget, todo })
                }
              >
                <EllipsisVertical size={18} strokeWidth={1.5} />
              </IconButton>
              <div className="hidden items-center sm:flex">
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
            </div>
          </li>
        ))}
      </ul>
      <Menu
        anchorEl={menu?.anchor}
        open={Boolean(menu)}
        onClose={() => setMenu(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={pick(onEdit)} sx={{ gap: 1.5, minWidth: 160 }}>
          <Pencil size={16} strokeWidth={1.5} />
          Edit
        </MenuItem>
        <MenuItem
          onClick={pick((todo) => onDelete(todo._id))}
          sx={{ gap: 1.5, color: "error.main" }}
        >
          <Trash2 size={16} strokeWidth={1.5} />
          Delete
        </MenuItem>
      </Menu>
    </>
  );
}
