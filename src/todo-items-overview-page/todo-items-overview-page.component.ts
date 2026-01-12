import { Component } from '@angular/core';
import {TodoItemsOverviewComponent} from "../todo-items-overview/todo-items-overview.component";

@Component({
  selector: 'app-todo-items-overview-page',
  imports: [
    TodoItemsOverviewComponent
  ],
  templateUrl: './todo-items-overview-page.component.html',
  styleUrl: './todo-items-overview-page.component.scss'
})
export class TodoItemsOverviewPageComponent {

}
