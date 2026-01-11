export interface ITodoItem {
  id: number;
  title: string;
  status: TodoItemStatus;
}

export type TodoItemStatus = "deleted" | "completed" | "active"
