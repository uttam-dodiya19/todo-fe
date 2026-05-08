/** Shape for todo items — adjust to match your API when you implement the feature. */
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}
