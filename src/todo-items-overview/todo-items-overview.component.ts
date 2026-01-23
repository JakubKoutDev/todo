import {Component, Inject, OnInit} from '@angular/core';
import {ReactiveFormsModule} from "@angular/forms";
import {TodoItemComponent} from "../todo-item/todo-item.component";
import {TodoService} from "../service/todo-service.service";
import {map, Observable} from "rxjs";
import {ITodoItem} from "../model/interface/todo-item.interface";
import {AsyncPipe, NgForOf, NgIf} from "@angular/common";
import {TodoItemStatus} from "../model/enum/todo-item-status.enum";
import {ITodoService, TODO_SERVICE} from '../model/interface/todo-service.interface';

@Component({
  selector: 'app-todo-items-overview',
  imports: [
    ReactiveFormsModule,
    TodoItemComponent,
    NgForOf,
    AsyncPipe,
    NgIf,
  ],
  providers: [{provide: TODO_SERVICE, useExisting: TodoService}],
  templateUrl: './todo-items-overview.component.html',
  styleUrl: './todo-items-overview.component.scss'
})
export class TodoItemsOverviewComponent implements OnInit {

  todos$: Observable<ITodoItem[]> | undefined

  public isTodoListEmpty$!: Observable<boolean>

  constructor(@Inject(TODO_SERVICE) private readonly todoService: ITodoService) {
  }


  ngOnInit() {
    this.todos$ = this.todoService.todos$.pipe(
      map(todos => todos.filter(todo => todo.status !== TodoItemStatus.Deleted))
    );

    this.isTodoListEmpty$ = this.todos$.pipe(
      map(todos => todos.length === 0)
    )
  }
}
