import {Component, Inject, OnInit} from '@angular/core';
import {ReactiveFormsModule} from "@angular/forms";
import {TodoItemComponent} from "../todo-item/todo-item.component";
import {map, Observable} from "rxjs";
import {AsyncPipe, NgForOf, NgIf} from "@angular/common";
import {ITodoService, TODO_SERVICE} from '../../../core/model/interface/todo-service.interface';
import {TodoService} from '../../../core/service/todo-service.service';
import {ITodoItem} from '../../../core/model/interface/todo-item.interface';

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
      map(todos => todos.filter(todo => todo.status !== "deleted"))
    );

    this.isTodoListEmpty$ = this.todos$.pipe(
      map(todos => todos.length === 0)
    )
  }
}
