import { Component } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {NavigationMenuComponent} from '../navigation-menu/navigation-menu.component';
import {AddNewTodoItemComponent} from '../add-new-todo-item/add-new-todo-item.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NavigationMenuComponent, AddNewTodoItemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'todo';
}
