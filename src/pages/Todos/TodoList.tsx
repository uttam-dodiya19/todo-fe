import { useState, useMemo } from "react";
import {
  Box,
  IconButton,
  Pagination,
  Tooltip,
  Typography,
  Checkbox,
} from "@mui/material";
import { Edit, Trash2 } from "lucide-react";
import type { Todo } from "../../types/todo.types";
import FormDropdown from "@/components/common/FormDropdown/FormDropdown";
import Search from "@/components/Search";

type TodoListProps = {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
};

const priorityConfig = {
  low: { color: "#10b981", label: "Low" },
  medium: { color: "#f59e0b", label: "Medium" },
  high: { color: "#ef4444", label: "High" },
} as const;

export default function TodoList({
  todos,
  onEdit,
  onDelete,
  onToggleComplete,
}: TodoListProps) {
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(6);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesPriority =
        filterPriority === "all" || todo.priority === filterPriority;
      const matchesStatus =
        filterStatus === "all" ||
        (filterStatus === "completed" && todo.completed) ||
        (filterStatus === "pending" && !todo.completed);
      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [todos, search, filterPriority, filterStatus]);

  const paginatedTodos = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredTodos.slice(start, start + rowsPerPage);
  }, [filteredTodos, page, rowsPerPage]);

  const totalPages = Math.ceil(filteredTodos.length / rowsPerPage);

  const handleRowsPerPageChange = (e: any) => {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  };

  return (
    <Box className="space-y-6">
      {/* Search and Filters */}
      <Box className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Search 
          onSearch={(val) => setSearch(val)} 
          placeholder="Search tasks..." 
          initialValue={search}
        />
        <Box className="flex gap-4">
          <FormDropdown
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            options={[
              { label: "All Priorities", value: "all" },
              { label: "Low", value: "low" },
              { label: "Medium", value: "medium" },
              { label: "High", value: "high" },
            ]}
            label="Priority"
          />
          <FormDropdown
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            options={[
              { label: "All Status", value: "all" },
              { label: "Pending", value: "pending" },
              { label: "Completed", value: "completed" },
            ]}
            label="Status"
          />
        </Box>
      </Box>

      {/* Task List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paginatedTodos.length > 0 ? (
          paginatedTodos.map((todo) => (
            <div
              key={todo.id}
              className={`glass-card p-4 flex items-center justify-between gap-4 group transition-all ${todo.completed ? "opacity-60" : ""}`}
            >
              <div className="flex items-center gap-4 flex-1">
                <Checkbox
                  checked={todo.completed}
                  onChange={() => onToggleComplete(todo.id)}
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
                        backgroundColor: priorityConfig[todo.priority].color,
                      }}
                    />
                    <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">
                      {priorityConfig[todo.priority].label}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {!todo.completed && (
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      onClick={() => onEdit(todo)}
                      className="text-indigo-400 hover:bg-indigo-500/10"
                    >
                      <Edit size={18} />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Delete">
                  <IconButton
                    size="small"
                    onClick={() => onDelete(todo.id)}
                    className="text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 size={18} />
                  </IconButton>
                </Tooltip>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center glass-card">
            <Typography color="text.secondary">
              No tasks found. Time to relax!
            </Typography>
          </div>
        )}
      </div>

      {/* Pagination and Rows per page */}
      <Box className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
        <Box className="flex items-center gap-4">
          <Typography variant="body2" className="text-slate-400">
            Rows per page:
          </Typography>
          <Box sx={{ width: 80 }}>
            <FormDropdown
              value={rowsPerPage.toString()}
              onChange={handleRowsPerPageChange}
              options={[
                { label: "6", value: "6" },
                { label: "12", value: "12" },
                { label: "24", value: "24" },
                { label: "All", value: filteredTodos.length.toString() },
              ]}
              label=""
            />
          </Box>
          <Typography variant="body2" className="text-slate-500">
            Showing {Math.min((page - 1) * rowsPerPage + 1, filteredTodos.length)} - {Math.min(page * rowsPerPage, filteredTodos.length)} of {filteredTodos.length}
          </Typography>
        </Box>

        {totalPages > 1 && (
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, v) => setPage(v)}
            color="primary"
            showFirstButton
            showLastButton
          />
        )}
      </Box>
    </Box>
  );
}
