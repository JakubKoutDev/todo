import {InjectionToken} from '@angular/core';
import {Observable} from 'rxjs';
import {ITodoItem} from './todo-item.interface';

export const TODO_SERVICE = new InjectionToken<ITodoService>("TODO_SERVICE")

export interface ITodoService {
  /**
   * Provides access to all todo items currently present in the system
   */
  todos$: Observable<ITodoItem[]>

  addTodo(title: string): void,

  deleteTodo(id: number): void,

  updateTodoItemTitle(id: number, title: string): void,

  /**
   * Checks if provided title already exists in the list of todos.
   * Runs every time a new item is being created or renamed. Exclusion of the items ID must be done when
   * renaming, in case user keeps the original title and saves it - the system would behave as if it found a duplicate
   * title without excluding the items ID
   *
   * @param title
   * @param excludeId
   */
  hasTodoWithTitle(title: string, excludeId?: number): boolean,

  toggleCompleted(id: number): void,
}
