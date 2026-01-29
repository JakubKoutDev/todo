import {ITodoItem,} from '../model/interface/todo-item.interface';
import {BehaviorSubject} from 'rxjs';
import {Injectable} from '@angular/core';
import {ITodoService} from '../model/interface/todo-service.interface';

@Injectable({
  providedIn: 'root'
})
export class TodoService implements ITodoService {

  private readonly STORAGE_KEY = "todos"

  // Contains an array of todo items
  private readonly todosSubject = new BehaviorSubject<ITodoItem[]>(this.loadFromStorage());

  // Exposing the BehaviorSubject as a simple Observable for other services
  readonly todos$ = this.todosSubject.asObservable();

  private nextId = 1;

  constructor() {
    const todos = this.todosSubject.value

    // Must be set based on what data is present in localStorage
    this.nextId = todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1
  }

  addTodo(title: string): void {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }

    const newTodo: ITodoItem = {
      id: this.nextId++,
      title: trimmedTitle,
      status: "active"
    };

    const currentTodos = this.todosSubject.value;
    const updatedTodos = [...currentTodos, newTodo]
    this.setTodos(updatedTodos)
  }

  deleteTodo(id: number) {
    this.updateTodo(id, todo =>
      ({...todo, status: "deleted"})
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
    const updatedTodos = this.todosSubject.value.map(todo => todo.id === id ? updater(todo) : todo)
    this.setTodos(updatedTodos)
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
    this.updateTodo(id, todo => ({
      ...todo, status: todo.status === "completed" ? "active" : "completed"
    }))
  }

  private loadFromStorage(): ITodoItem[] {
    const raw = localStorage.getItem(this.STORAGE_KEY)
    if (!raw) return []

    try {
      return JSON.parse(raw) as ITodoItem[];
    } catch {
      return []
    }
  }

  private saveToStorage(todos: ITodoItem[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(todos))
  }

  private setTodos(todos: ITodoItem[]) {
    this.todosSubject.next(todos)
    this.saveToStorage(todos)
  }
}
