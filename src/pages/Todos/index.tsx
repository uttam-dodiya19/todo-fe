import { useState, useEffect, useCallback } from "react";
import { Box, Typography } from "@mui/material";
import dayjs from "dayjs";
import TodoForm from "@/pages/Todos/TodoForm";
import TodoList from "@/pages/Todos/TodoList";
import type { Todo, SingleTodoResponse } from "@/types/todo.types";
import type { TodoFormData } from "@/utils/todoValidation";
import { Sparkles } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  fetchTodoById,
  clearCurrentTodo,
  updateTodos,
} from "@/store/slices/todoSlice";
import { toast } from "react-toastify";

export default function TodosPage() {
  const dispatch = useAppDispatch();
  const { todos, loading, currentTodo, total, totalPages } = useAppSelector(
    (state) => state.todos,
  );

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState<string>("all");
  const [completed, setCompleted] = useState<boolean | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);

  const loadTodos = useCallback(() => {
    const controller = new AbortController();
    const params: unknown = {
      page: currentPage,
      search: search || undefined,
      priority: priority === "all" ? undefined : priority,
      completed: completed === undefined ? undefined : completed,
    };
    dispatch(fetchTodos(params, { signal: controller.signal }));
    return () => controller.abort();
  }, [dispatch, currentPage, search, priority, completed]);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const handleCreate = (data: TodoFormData) => {
    dispatch(createTodo(data))
      .unwrap()
      .then((res: SingleTodoResponse) => {
        toast.success(res.message);
        loadTodos();
      })
      .catch((error: string) => {
        toast.error(error);
      });
  };

  const handleUpdate = (data: TodoFormData) => {
    if (!currentTodo) return;
    dispatch(updateTodo({ id: currentTodo._id, data }))
      .unwrap()
      .then((res: SingleTodoResponse) => {
        toast.success(res.message);
        dispatch(clearCurrentTodo());
        loadTodos();
      })
      .catch((error: string) => {
        toast.error(error);
      });
  };

  const handleEdit = (todo: Todo) => {
    dispatch(fetchTodoById(todo._id))
      .unwrap()

      .catch((error: string) => {
        toast.error(error);
      });
  };

  const handleDelete = (id: string) => {
    dispatch(deleteTodo(id))
      .unwrap()
      .then((res: { id: string; message: string }) => {
        toast.success(res.message);
        loadTodos();
      })
      .catch((error: string) => {
        toast.error(error);
      });
  };

  const handleToggleComplete = (todo: Todo) => {
    dispatch(
      updateTodos(
        todos.map((t) =>
          t._id === todo._id ? { ...t, completed: !todo.completed } : t,
        ),
      ),
    );
    dispatch(
      updateTodo({
        id: todo._id,
        data: { completed: !todo.completed },
      }),
    )
      .unwrap()
      .then((res: SingleTodoResponse) => {
        toast.success(res.message);
        loadTodos();
      })
      .catch((error: string) => {
        dispatch(
          updateTodos(
            todos.map((t) =>
              t._id === todo._id ? { ...t, completed: todo.completed } : t,
            ),
          ),
        );
        toast.error(error);
      });
  };

  return (
    <Box className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="text-amber-400" size={20} />
            <Typography
              variant="overline"
              className="text-slate-400 font-bold tracking-widest"
            >
              {dayjs().format("MMM D, YYYY, h:mm A")}
            </Typography>
          </div>
          <Typography
            variant="h3"
            component="h1"
            className="font-extrabold text-white"
          >
            Focus on your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Goals
            </span>
          </Typography>
        </div>
      </header>

      <section className="space-y-4">
        <Typography
          variant="h6"
          className="text-slate-200 font-semibold flex items-center gap-2"
        >
          {currentTodo ? "Edit Task" : "Create New Task"}
        </Typography>
        <TodoForm
          onSubmit={currentTodo ? handleUpdate : handleCreate}
          initialData={currentTodo}
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <Typography variant="h6" className="text-slate-200 font-semibold">
            Active Tasks
          </Typography>
          <Typography variant="body2" className="text-slate-500">
            Showing {todos.length} of {total} tasks
          </Typography>
        </div>
        <TodoList
          todos={todos}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleComplete={handleToggleComplete}
          search={search}
          onSearchChange={setSearch}
          priority={priority}
          onPriorityChange={setPriority}
          completed={completed}
          onCompletedChange={setCompleted}
          page={currentPage}
          onPageChange={setCurrentPage}
          totalPages={totalPages}
        />
      </section>
    </Box>
  );
}
