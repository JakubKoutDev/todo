import {TODO_STATUS} from '../../../const/todo-status.const';

export type TodoItemStatus = typeof TODO_STATUS[keyof typeof TODO_STATUS]
