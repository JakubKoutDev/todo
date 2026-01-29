import {Component, signal} from '@angular/core';
import {TodoItemsOverviewComponent} from '../../features/todos/todo-items-overview/todo-items-overview.component';
import {FiltersComponent} from '../../features/filters/filters/filters.component';
import {FilterCriteria} from '../../core/model/type/filter-criteria.type';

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
  readonly filter = signal<FilterCriteria>('All');

}
