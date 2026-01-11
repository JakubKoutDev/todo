import { Component } from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {NavigationMenuComponent} from '../navigation-menu/navigation-menu.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NavigationMenuComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'todo';
}
