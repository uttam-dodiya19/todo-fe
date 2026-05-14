import {
  Box,
  IconButton,
  Pagination,
  Tooltip,
  Typography,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { Edit, Trash2 } from "lucide-react";
import TodoListSkeleton from "@/components/skeleton/TodoListSkeleton";
import type { Todo } from "../../types/todo.types";
import FormDropdown from "@/components/common/FormDropdown/FormDropdown";
import Search from "@/components/Search";

type TodoListProps = {
  todos: Todo[];
  loading?: boolean;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (todo: Todo) => void;
  search: string;
  onSearchChange: (val: string) => void;
  priority: string;
  onPriorityChange: (val: string) => void;
  completed: boolean | undefined;
  onCompletedChange: (val: boolean | undefined) => void;
  page: number;
  onPageChange: (val: number) => void;
  totalPages: number;
};

const priorityConfig = {
  low: { color: "#10b981", label: "Low" },
  medium: { color: "#f59e0b", label: "Medium" },
  high: { color: "#ef4444", label: "High" },
} as const;

export default function TodoList({
  todos,
  loading,
  onEdit,
  onDelete,
  onToggleComplete,
  search,
  onSearchChange,
  priority,
  onPriorityChange,
  completed,
  onCompletedChange,
  page,
  onPageChange,
  totalPages,
}: TodoListProps) {
  return (
    <Box className="space-y-6">
      {/* Search and Filters */}
      <Box className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <Box className="md:col-span-5">
          <Search
            onSearch={onSearchChange}
            placeholder="Search tasks..."
            initialValue={search}
          />
        </Box>
        <Box className="md:col-span-3">
          <FormDropdown
            value={priority}
            onChange={(e) => onPriorityChange(e.target.value)}
            options={[
              { label: "All Priorities", value: "all" },
              { label: "Low", value: "low" },
              { label: "Medium", value: "medium" },
              { label: "High", value: "high" },
            ]}
            label="Priority"
          />
        </Box>
        <Box className="md:col-span-4 flex items-center justify-end">
          <FormControlLabel
            control={
              <Checkbox
                checked={completed === true}
                indeterminate={completed === undefined}
                onChange={() => {
                  if (completed === undefined) onCompletedChange(true);
                  else if (completed === true) onCompletedChange(false);
                  else onCompletedChange(undefined);
                }}
                sx={{
                  color: "rgba(255,255,255,0.2)",
                  "&.Mui-checked": { color: "#6366f1" },
                  "&.MuiCheckbox-indeterminate": { color: "#6366f1" },
                }}
              />
            }
            label={
              <Typography className="text-slate-300 text-sm font-medium">
                {completed === undefined
                  ? "All Status"
                  : completed
                    ? "Completed Only"
                    : "Pending Only"}
              </Typography>
            }
          />
        </Box>
      </Box>

      {/* Task List */}
      <div className="relative min-h-[200px]">
        {loading && <TodoListSkeleton />}

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {todos.length > 0
            ? todos.map((todo) => (
                <div
                  key={todo._id}
                  className={`glass-card p-4 flex items-center justify-between gap-4 group transition-all ${todo.completed ? "opacity-60" : ""}`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <Checkbox
                      checked={todo.completed}
                      onChange={() => onToggleComplete(todo)}
                      sx={{
                        color: "rgba(255,255,255,0.2)",
                        "&.Mui-checked": { color: "#6366f1" },
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <Typography
                        variant="body1"
                        className={`font-medium truncate ${todo.completed ? "line-through text-slate-500" : "text-slate-200"}`}
                      >
                        {todo.title}
                      </Typography>
                      <div className="flex items-center gap-2 mt-1">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor:
                              priorityConfig[todo.priority]?.color || "#ccc",
                          }}
                        />
                        <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">
                          {priorityConfig[todo.priority]?.label || "Normal"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        onClick={() => onEdit(todo)}
                        className="text-indigo-400 hover:bg-indigo-500/10"
                      >
                        <Edit size={18} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        onClick={() => onDelete(todo._id)}
                        className="text-rose-400 hover:bg-rose-500/10"
                      >
                        <Trash2 size={18} />
                      </IconButton>
                    </Tooltip>
                  </div>
                </div>
              ))
            : !loading && (
                <div className="col-span-full py-12 text-center glass-card">
                  <Typography color="text.secondary">
                    No tasks found. Time to relax!
                  </Typography>
                </div>
              )}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box className="flex items-center justify-center pt-4 border-t border-white/5">
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, v) => onPageChange(v)}
            color="primary"
            showFirstButton
            showLastButton
            sx={{
              "& .MuiPaginationItem-root": {
                color: "rgba(255,255,255,0.6)",
                borderColor: "rgba(255,255,255,0.1)",
                "&.Mui-selected": {
                  backgroundColor: "rgba(99, 102, 241, 0.2)",
                  color: "#818cf8",
                  borderColor: "rgba(99, 102, 241, 0.4)",
                },
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.05)",
                },
              },
            }}
          />
        </Box>
      )}
    </Box>
  );
}
