import {ITodoItem, } from '../model/interface/todo-item.interface';
import {BehaviorSubject} from 'rxjs';
import {Injectable} from '@angular/core';
import {TodoItemStatus} from '../model/enum/todo-item-status.enum';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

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
}
