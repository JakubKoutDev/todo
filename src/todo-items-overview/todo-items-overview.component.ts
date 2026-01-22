import {Component, OnInit} from '@angular/core';
import {ReactiveFormsModule} from "@angular/forms";
import {TodoItemComponent} from "../todo-item/todo-item.component";
import {TodoService} from "../service/add-new-todo-item.service";
import {map, Observable} from "rxjs";
import {ITodoItem} from "../model/interface/todo-item.interface";
import {AsyncPipe, NgForOf, NgIf} from "@angular/common";
import {TodoItemStatus} from "../model/enum/todo-item-status.enum";

@Component({
  selector: 'app-todo-items-overview',
  imports: [
    ReactiveFormsModule,
    TodoItemComponent,
    NgForOf,
    AsyncPipe,
    NgIf,
  ],
  templateUrl: './todo-items-overview.component.html',
  styleUrl: './todo-items-overview.component.scss'
})
export class TodoItemsOverviewComponent implements OnInit {

  constructor(protected readonly todoService: TodoService) {
  }

  todos$: Observable<ITodoItem[]> | undefined

  public isTodoListEmpty$!: Observable<boolean>

  ngOnInit() {
    this.todos$ = this.todoService.todos$.pipe(
      map(todos => todos.filter(todo => todo.status !== TodoItemStatus.Deleted))
    );

    this.isTodoListEmpty$ = this.todos$.pipe(
      map(todos => todos.length === 0)
    )
  }
}
