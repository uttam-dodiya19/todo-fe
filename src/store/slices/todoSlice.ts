import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import * as todoService from "@/services/todoService";
import { getApiErrorMessage } from "@/utils/axiosInstance";
import type { Todo, TodoQuery, TodoUpdate } from "@/types/todo.types";
import type { TodoFormData } from "@/utils/todoValidation";

interface TodoState {
  todos: Todo[];
  currentTodo: Todo | null;
  loading: boolean;
  error: string | null;
  total: number;
  totalPages: number;
}

const initialState: TodoState = {
  todos: [],
  currentTodo: null,
  loading: false,
  error: null,
  total: 0,
  totalPages: 0,
};

export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",
  async (params: TodoQuery, { rejectWithValue, signal }) => {
    try {
      return await todoService.getTodos(params, signal);
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

export const fetchTodoById = createAsyncThunk(
  "todos/fetchTodoById",
  async (id: string, { rejectWithValue }) => {
    try {
      return await todoService.getTodoById(id);
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

export const createTodo = createAsyncThunk(
  "todos/createTodo",
  async (todo: TodoFormData, { rejectWithValue }) => {
    try {
      return await todoService.createTodo(todo);
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

export const updateTodo = createAsyncThunk(
  "todos/updateTodo",
  async (
    { id, data }: { id: string; data: TodoUpdate },
    { rejectWithValue },
  ) => {
    try {
      return await todoService.updateTodo(id, data);
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

export const deleteTodo = createAsyncThunk(
  "todos/deleteTodo",
  async (id: string, { rejectWithValue }) => {
    try {
      const { message } = await todoService.deleteTodo(id);
      return { id, message };
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    resetTodos: () => initialState,
    clearCurrentTodo: (state) => {
      state.currentTodo = null;
    },
    // Changes one task only, so undoing it can't bring back an older list.
    setTodoCompleted: (
      state,
      action: PayloadAction<{ id: string; completed: boolean }>,
    ) => {
      const todo = state.todos.find((t) => t._id === action.payload.id);
      if (todo) todo.completed = action.payload.completed;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Todos
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload.data;
        state.total = action.payload.total;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        // A cancelled request has been replaced; the newer one owns `loading`.
        if (action.meta.aborted) return;
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(fetchTodoById.pending, (state) => {
        state.currentTodo = null;
      })
      .addCase(fetchTodoById.fulfilled, (state, action) => {
        state.currentTodo = action.payload.data;
      });
  },
});

export const { resetTodos, clearCurrentTodo, setTodoCompleted } =
  todoSlice.actions;
export default todoSlice.reducer;
