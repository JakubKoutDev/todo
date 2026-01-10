import { Routes } from '@angular/router';
import {AppComponent} from './app.component';
import {TodoItemsOverviewComponent} from '../todo-items-overview/todo-items-overview.component';
import {CompletedTasksPageComponent} from '../completed-tasks-page/completed-tasks-page.component';

export const routes: Routes = [
  {
    path: '',
    title: "Todo items overview",
    component: TodoItemsOverviewComponent,
  },
  {path: "completed-tasks-overview",
  title: "Completed tasks overview",
  component: CompletedTasksPageComponent
  }
];
