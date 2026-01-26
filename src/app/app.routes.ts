import {Routes} from '@angular/router';
import {TodoItemsOverviewPageComponent} from './pages/todo-items-overview-page/todo-items-overview-page.component';
import {CompletedTasksPageComponent} from './pages/completed-tasks-page/completed-tasks-page.component';
import {FutureTodoItemsPageComponent} from './pages/future-todo-items-page/future-todo-items-page.component';
import {DeletedTodoItemsPageComponent} from './pages/deleted-todo-items-page/deleted-todo-items-page.component';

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
