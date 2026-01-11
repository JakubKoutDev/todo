import { Component } from '@angular/core';
import {AddNewTodoItemComponent} from '../add-new-todo-item/add-new-todo-item.component';

@Component({
  selector: 'app-todo-items-overview',
  imports: [
    AddNewTodoItemComponent
  ],
  templateUrl: './todo-items-overview.component.html',
  styleUrl: './todo-items-overview.component.scss'
})
export class TodoItemsOverviewComponent {

}
