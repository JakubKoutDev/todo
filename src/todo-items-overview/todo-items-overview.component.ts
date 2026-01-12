import {Component, OnInit} from '@angular/core';
import {AsyncPipe, NgForOf} from "@angular/common";
import {TodoService} from "../service/add-new-todo-item.service";
import {Observable} from "rxjs";
import {ITodoItem} from "../model/interface/todo-item.interface";

@Component({
    selector: 'app-todo-items-overview',
    imports: [
        NgForOf,
        AsyncPipe
    ],
    templateUrl: './todo-items-overview.component.html',
    styleUrl: './todo-items-overview.component.scss'
})
export class TodoItemsOverviewComponent implements OnInit{
    constructor(private readonly todoService: TodoService) {
    }

    todos$: Observable<ITodoItem[]> | undefined

    ngOnInit() {
        this.todos$ = this.todoService.todos$
    }
}
