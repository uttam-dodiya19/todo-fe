import axiosInstance from "@/utils/axiosInstance";
import type {
  SingleTodoResponse,
  TodoQuery,
  TodoResponse,
  TodoUpdate,
} from "@/types/todo.types";
import type { TodoFormData } from "@/utils/todoValidation";

export async function getTodos(params: TodoQuery, signal?: AbortSignal) {
  const response = await axiosInstance.get<TodoResponse>("/todos", {
    params,
    signal,
  });
  return response.data;
}

export async function getTodoById(id: string) {
  const response = await axiosInstance.get<SingleTodoResponse>(`/todos/${id}`);
  return response.data;
}

export async function createTodo(todo: TodoFormData) {
  const response = await axiosInstance.post<SingleTodoResponse>("/todos", todo);
  return response.data;
}

export async function updateTodo(id: string, data: TodoUpdate) {
  const response = await axiosInstance.put<SingleTodoResponse>(
    `/todos/${id}`,
    data,
  );
  return response.data;
}

export async function deleteTodo(id: string) {
  const response = await axiosInstance.delete<{ message: string }>(
    `/todos/${id}`,
  );
  return response.data;
}
