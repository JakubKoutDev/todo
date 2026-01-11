import {Routes} from '@angular/router';
import {AppComponent} from './app.component';
import {TodoItemsOverviewPageComponent} from '../todo-items-overview-page/todo-items-overview-page.component';
import {CompletedTasksPageComponent} from '../completed-tasks-page/completed-tasks-page.component';
import {FutureTodoItemsPageComponent} from '../future-todo-items-page/future-todo-items-page.component';
import {DeletedTodoItemsPageComponent} from '../deleted-todo-items-page/deleted-todo-items-page.component';

export const routes: Routes = [
  {
    path: '',
    title: "Todo items overview",
    component: TodoItemsOverviewPageComponent,
  },
  {
    path: "completed-tasks",
    title: "Completed tasks overview",
    component: CompletedTasksPageComponent
  }, {
    path: "future-tasks",
    title: "Completed tasks overview",
    component: FutureTodoItemsPageComponent
  }, {
    path: "deleted-tasks",
    title: "Completed tasks overview",
    component: DeletedTodoItemsPageComponent
  },
];
