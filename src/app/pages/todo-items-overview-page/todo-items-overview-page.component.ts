import { Component } from '@angular/core';
import {TodoItemsOverviewComponent} from '../../features/todos/todo-items-overview/todo-items-overview.component';
import {FiltersComponent} from '../../features/filters/filters/filters.component';

@Component({
  selector: 'app-todo-items-overview-page',
  imports: [
    TodoItemsOverviewComponent,
    FiltersComponent
  ],
  templateUrl: './todo-items-overview-page.component.html',
  styleUrl: './todo-items-overview-page.component.scss'
})
export class TodoItemsOverviewPageComponent {

}
