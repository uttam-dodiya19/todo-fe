export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt: string;
}

// the fields the server lets a client change
export type TodoUpdate = Partial<Pick<Todo, "title" | "completed" | "priority">>;

export interface TodoQuery {
  completed?: boolean;
  priority?: Todo["priority"];
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "title" | "priority" | "completed";
  order?: "asc" | "desc";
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
