import { useState, useMemo } from "react";
import { Box, Typography } from "@mui/material";
import { formatDate } from "@/utils/formatDate";
import TodoForm from "@/pages/Todos/TodoForm";
import TodoList from "@/pages/Todos/TodoList";
import type { Todo } from "@/types/todo.types";
import type { TodoFormData } from "@/utils/todoValidation";
import { Sparkles } from "lucide-react";

const mockTodos: Todo[] = [
  {
    id: "1",
    title: "Learn React and Framer Motion",
    completed: false,
    priority: "high",
  },
  {
    id: "2",
    title: "Build a premium Todo dashboard",
    completed: true,
    priority: "medium",
  },
  {
    id: "3",
    title: "Integrate Chart.js for analytics",
    completed: false,
    priority: "low",
  },
];

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>(mockTodos);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    return { total, completed, pending: total - completed };
  }, [todos]);

  const handleCreate = (data: TodoFormData) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title: data.title,
      priority: data.priority,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const handleUpdate = (data: TodoFormData) => {
    if (!editingTodo) return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === editingTodo.id
          ? { ...todo, title: data.title, priority: data.priority }
          : todo,
      ),
    );
    setEditingTodo(null);
  };

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleToggleComplete = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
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
              {formatDate(new Date())}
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
        <div className="flex gap-4">
          <div className="glass-card px-4 py-2 flex flex-col">
            <span className="text-xs text-slate-500 font-bold uppercase">
              Pending
            </span>
            <span className="text-xl font-bold text-indigo-400">
              {stats.pending}
            </span>
          </div>
          <div className="glass-card px-4 py-2 flex flex-col">
            <span className="text-xs text-slate-500 font-bold uppercase">
              Done
            </span>
            <span className="text-xl font-bold text-emerald-400">
              {stats.completed}
            </span>
          </div>
        </div>
      </header>

      <section className="space-y-4">
        <Typography
          variant="h6"
          className="text-slate-200 font-semibold flex items-center gap-2"
        >
          {editingTodo ? "Edit Task" : "Create New Task"}
        </Typography>
        <TodoForm
          onSubmit={editingTodo ? handleUpdate : handleCreate}
          initialData={editingTodo}
        />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <Typography variant="h6" className="text-slate-200 font-semibold">
            Active Tasks
          </Typography>
          <Typography variant="body2" className="text-slate-500">
            Showing {todos.length} tasks
          </Typography>
        </div>
        <TodoList
          todos={todos}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleComplete={handleToggleComplete}
        />
      </section>
    </Box>
  );
}
