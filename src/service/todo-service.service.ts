import {ITodoItem,} from '../model/interface/todo-item.interface';
import {BehaviorSubject} from 'rxjs';
import {Injectable} from '@angular/core';
import {TodoItemStatus} from '../model/enum/todo-item-status.enum';
import {ITodoService} from '../model/interface/todo-service.interface';

@Injectable({
  providedIn: 'root'
})
export class TodoService implements ITodoService{

  // Contains an array of todo items
  private readonly todosSubject = new BehaviorSubject<ITodoItem[]>([]);

  // Exposing the BehaviorSubject as a simple Observable for other services
  readonly todos$ = this.todosSubject.asObservable();

  private nextId = 1;

  addTodo(title: string): void {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    const newTodo: ITodoItem = {
      id: this.nextId++,
      title: trimmedTitle,
      status: TodoItemStatus.Active
    };

    const currentTodos = this.todosSubject.value;
    this.todosSubject.next([...currentTodos, newTodo]);
  }

  deleteTodo(id: number) {
    this.updateTodo(id, todo =>
      ({...todo, status: TodoItemStatus.Deleted})
    )
  }

  updateTodoItemTitle(id: number, title: string) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return

    this.updateTodo(id, todo => ({
      ...todo,
      title: trimmedTitle
    }))
  }

  private updateTodo(id: number, updater: (todo: ITodoItem) => ITodoItem): void {
    this.todosSubject.next(
      this.todosSubject.value.map(todo =>
        todo.id === id ? updater(todo) : todo)
    )
  }

  // If renaming item (not creating a new one), ID must be provided in case user keeps the same title and saves,
  // which would lead to the "Duplicate found" error if the ID is not excluded from consideration
  hasTodoWithTitle(title: string, excludeId?: number): boolean {
    const normalizedTitle = title.trim().toLowerCase()

    if (excludeId) {
      return this.todosSubject.value.some(todo => todo.status !== "deleted" && todo.id !== excludeId && todo.title.trim().toLowerCase() === normalizedTitle)
    } else return this.todosSubject.value.some(todo => todo.status !== "deleted" && todo.title.trim().toLowerCase() === normalizedTitle)
  }

  toggleCompleted(id: number) {
    this.todosSubject.next(
      this.todosSubject.value.map(todo =>
        todo.id === id ? {...todo, status: todo.status === TodoItemStatus.Completed ? TodoItemStatus.Active : TodoItemStatus.Completed} : todo)
    )
  }

}
