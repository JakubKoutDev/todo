import {TodoItemStatus} from '../enum/todo-item-status.enum';

export interface ITodoItem {
  id: number;
  title: string;
  status: TodoItemStatus;
}

