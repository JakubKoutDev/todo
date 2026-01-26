import {TodoItemStatus} from '../type/todo-item-status.type';

export interface ITodoItem {
  id: number;
  title: string;
  status: TodoItemStatus;
}

