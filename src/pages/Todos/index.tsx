import { useState, useEffect, useCallback } from "react";
import { Pagination, useMediaQuery } from "@mui/material";
import dayjs from "dayjs";
import TodoForm from "@/pages/Todos/TodoForm";
import TodoFilters from "@/pages/Todos/TodoFilters";
import TodoList from "@/pages/Todos/TodoList";
import type { Todo, SingleTodoResponse } from "@/types/todo.types";
import type { TodoFormData } from "@/utils/todoValidation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  fetchTodoById,
  clearCurrentTodo,
  setTodoCompleted,
} from "@/store/slices/todoSlice";
import { toast } from "react-toastify";

export default function TodosPage() {
  const dispatch = useAppDispatch();
  const isPhone = useMediaQuery("(width < 40rem)");
  const { todos, loading, error, currentTodo, total, totalPages } =
    useAppSelector((state) => state.todos);

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState<string>("all");
  const [completed, setCompleted] = useState<boolean | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  // Bumped after a change, so the reload uses the filters set by then.
  const [reloadKey, setReloadKey] = useState(0);
  const reload = () => setReloadKey((key) => key + 1);

  // A new filter starts again from page 1. Stable, because Search has it in an effect.
  const changeSearch = useCallback((value: string) => {
    setSearch(value);
    setCurrentPage(1);
  }, []);
  const changePriority = (value: string) => {
    setPriority(value);
    setCurrentPage(1);
  };
  const changeCompleted = (value: boolean | undefined) => {
    setCompleted(value);
    setCurrentPage(1);
  };

  useEffect(() => {
    const request = dispatch(
      fetchTodos({
        page: currentPage,
        search: search || undefined,
        priority:
          priority === "all" ? undefined : (priority as Todo["priority"]),
        completed,
      }),
    );
    request
      .unwrap()
      .then(({ totalPages }) => {
        // e.g. the last task on the last page was just deleted
        const lastPage = Math.max(totalPages, 1);
        if (currentPage > lastPage) setCurrentPage(lastPage);
      })
      .catch(() => {}); // failures show through `error`; cancelling is expected
    return () => {
      request.abort();
    };
  }, [dispatch, currentPage, search, priority, completed, reloadKey]);

  useEffect(() => {
    if (error) {
      toast.error(`Couldn't load your tasks: ${error}`, { toastId: "load" });
    }
  }, [error]);

  const handleCreate = (data: TodoFormData) => {
    dispatch(createTodo(data))
      .unwrap()
      .then((res: SingleTodoResponse) => {
        toast.success(res.message);
        reload();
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
        reload();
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
        reload();
      })
      .catch((error: string) => {
        toast.error(error);
      });
  };

  const handleToggleComplete = (todo: Todo) => {
    const show = (completed: boolean) =>
      dispatch(setTodoCompleted({ id: todo._id, completed }));

    show(!todo.completed);
    dispatch(
      updateTodo({
        id: todo._id,
        data: { completed: !todo.completed },
      }),
    )
      .unwrap()
      .then((res: SingleTodoResponse) => {
        toast.success(res.message);
        reload();
      })
      .catch((error: string) => {
        show(todo.completed);
        toast.error(error);
      });
  };

  const filtered =
    Boolean(search) || priority !== "all" || completed !== undefined;

  return (
    <div
      // room under the list for the docked add line on phones
      className={`grid gap-4 sm:gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10 ${currentTodo ? "max-sm:pb-36" : "max-sm:pb-20"}`}
    >
      <aside className="flex flex-col gap-4 lg:gap-6">
        <header>
          <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">
            {dayjs().format("dddd")} <br className="max-lg:hidden" />
            {dayjs().format("D MMMM")}
          </h1>
          <p className="mt-1 text-sm text-muted tabular-nums sm:mt-2">
            Showing {todos.length} of {total} {total === 1 ? "task" : "tasks"}
          </p>
        </header>
        <TodoFilters
          search={search}
          onSearchChange={changeSearch}
          priority={priority}
          onPriorityChange={changePriority}
          completed={completed}
          onCompletedChange={changeCompleted}
        />
      </aside>

      <section aria-label="Your list" className="flex min-w-0 flex-col gap-4">
        <div className="sheet overflow-hidden">
          <TodoForm
            onSubmit={currentTodo ? handleUpdate : handleCreate}
            onCancel={() => dispatch(clearCurrentTodo())}
            initialData={currentTodo}
          />
          <TodoList
            todos={todos}
            loading={loading}
            editingId={currentTodo?._id}
            emptyMessage={
              error
                ? "Your tasks didn't load. Refresh the page to try again"
                : filtered
                ? "No tasks match these filters"
                : "Nothing on your list. Add your first task"
            }
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleComplete={handleToggleComplete}
          />
        </div>
        {totalPages > 1 && (
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, value) => setCurrentPage(value)}
            color="primary"
            siblingCount={isPhone ? 0 : 1}
            className="self-center"
          />
        )}
      </section>
    </div>
  );
}
