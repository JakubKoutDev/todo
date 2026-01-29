import { Component } from '@angular/core';
import { RouterOutlet} from '@angular/router';
import {NavigationMenuComponent} from './features/nav/navigation-menu/navigation-menu.component';
import {ScaffoldingComponent} from './shared/ui/scaffolding/scaffolding.component';
import {AddNewTodoItemComponent} from './features/add-new-todo-item/add-new-todo-item.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavigationMenuComponent, AddNewTodoItemComponent, ScaffoldingComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'todo';
}
