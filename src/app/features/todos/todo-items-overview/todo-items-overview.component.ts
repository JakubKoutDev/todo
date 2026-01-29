import {Component, computed, Inject, Input} from '@angular/core';
import {ReactiveFormsModule} from "@angular/forms";
import {TodoItemComponent} from "../todo-item/todo-item.component";
import {NgForOf, NgIf} from "@angular/common";
import {ITodoService, TODO_SERVICE} from '../../../core/model/interface/todo-service.interface';
import {TodoService} from '../../../core/service/todo-service.service';
import {toSignal} from '@angular/core/rxjs-interop';
import {FilterCriteria} from '../../../core/model/type/filter-criteria.type';

@Component({
  selector: 'app-todo-items-overview',
  imports: [
    ReactiveFormsModule,
    TodoItemComponent,
    NgForOf,
    NgIf,
  ],
  providers: [{provide: TODO_SERVICE, useExisting: TodoService}],
  templateUrl: './todo-items-overview.component.html',
  styleUrl: './todo-items-overview.component.scss'
})
export class TodoItemsOverviewComponent {

  @Input({ required: true }) filter!: () => FilterCriteria;

  readonly todos;
  readonly filteredTodos;
  readonly isTodoListEmpty;

  constructor(@Inject(TODO_SERVICE) todoService: ITodoService) {
    this.todos = toSignal(todoService.todos$, { initialValue: [] });

    this.filteredTodos = computed(() =>
      this.todos()
        .filter(todo => todo.status !== 'deleted')
        .filter(todo => {
          const f = this.filter();
          if (f === 'All') return true;
          return todo.status === f.toLowerCase();
        })
    );

    this.isTodoListEmpty = computed(
      () => this.filteredTodos().length === 0
    );
  }
}
