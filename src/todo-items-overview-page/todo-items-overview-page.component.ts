import { Component } from '@angular/core';
import {AddNewTodoItemComponent} from '../add-new-todo-item/add-new-todo-item.component';

@Component({
  selector: 'app-todo-items-overview-page',
  imports: [
    AddNewTodoItemComponent
  ],
  templateUrl: './todo-items-overview-page.component.html',
  styleUrl: './todo-items-overview-page.component.scss'
})
export class TodoItemsOverviewPageComponent {

}
