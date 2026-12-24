import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import axiosInstance, { getApiErrorMessage } from "@/utils/axiosInstance";
import type {
  Todo,
  TodoResponse,
  SingleTodoResponse,
} from "@/types/todo.types";

interface TodoState {
  todos: Todo[];
  currentTodo: Todo | null;
  loading: boolean;
  error: string | null;
  total: number;
  page: number;
  totalPages: number;
}

const initialState: TodoState = {
  todos: [],
  currentTodo: null,
  loading: false,
  error: null,
  total: 0,
  page: 1,
  totalPages: 0,
};

export const fetchTodos = createAsyncThunk(
  "todos/fetchTodos",
  async (
    params: {
      completed?: boolean;
      priority?: string;
      search?: string;
      page?: number;
    },
    { rejectWithValue, signal },
  ) => {
    try {
      const response = await axiosInstance.get("/todos", { params, signal });
      return response.data as TodoResponse;
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

export const fetchTodoById = createAsyncThunk(
  "todos/fetchTodoById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/todos/${id}`);
      return response.data as SingleTodoResponse;
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

export const createTodo = createAsyncThunk(
  "todos/createTodo",
  async (
    todo: { title: string; priority: "low" | "medium" | "high" },
    { rejectWithValue },
  ) => {
    try {
      const response = await axiosInstance.post("/todos", todo);
      return response.data as SingleTodoResponse;
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

export const updateTodo = createAsyncThunk(
  "todos/updateTodo",
  async (
    { id, data }: { id: string; data: Partial<Todo> },
    { rejectWithValue },
  ) => {
    try {
      const response = await axiosInstance.put(`/todos/${id}`, data);
      return response.data as SingleTodoResponse;
    } catch (error: unknown) {
      return rejectWithValue(getApiErrorMessage(error));
    }
  },
);

export const deleteTodo = createAsyncThunk(
  "todos/deleteTodo",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(`/todos/${id}`);
      return { id, message: response.data.message };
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
    updateTodos: (state, action: PayloadAction<Todo[]>) => {
      state.todos = action.payload;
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
        state.page = action.payload.page;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        // A cancelled request has been replaced; the newer one owns `loading`.
        if (action.meta.aborted) return;
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(fetchTodoById.fulfilled, (state, action) => {
        state.currentTodo = action.payload.data;
      });
  },
});

export const { resetTodos, clearCurrentTodo, updateTodos } = todoSlice.actions;
export default todoSlice.reducer;
