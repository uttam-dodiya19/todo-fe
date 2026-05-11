export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
}

export interface TodoResponse {
  message: string;
  data: Todo[];
  total: number;
  page: number;
  totalPages: number;
}

export interface SingleTodoResponse {
  message: string;
  data: Todo;
}
