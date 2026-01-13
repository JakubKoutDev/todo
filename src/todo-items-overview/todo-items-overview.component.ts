import {Component, OnInit} from '@angular/core';
import {ReactiveFormsModule} from "@angular/forms";
import {TodoItemComponent} from "../todo-item/todo-item.component";

@Component({
  selector: 'app-todo-items-overview',
  imports: [
    ReactiveFormsModule,
    TodoItemComponent,
  ],
  templateUrl: './todo-items-overview.component.html',
  styleUrl: './todo-items-overview.component.scss'
})
export class TodoItemsOverviewComponent {
}
