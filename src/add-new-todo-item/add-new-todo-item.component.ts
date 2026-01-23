import {Component, Inject, OnInit} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {MatFormField, MatInput, MatLabel} from "@angular/material/input";
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {TodoService} from '../service/todo-service.service';
import {Observable} from 'rxjs';
import {ITodoItem} from '../model/interface/todo-item.interface';
import {MatDialog, } from '@angular/material/dialog';
import {DialogComponent} from '../dialog/dialog.component';
import {dialogTodoItemNameAlreadyExists} from '../const/dialog-config.const';
import {ITodoService, TODO_SERVICE} from '../model/interface/todo-service.interface';

@Component({
  selector: 'app-add-new-todo-item',
  imports: [
    MatButton,
    MatFormField,
    MatInput,
    MatLabel,
    MatFormField,
    ReactiveFormsModule,
  ],
  providers: [{provide: TODO_SERVICE, useExisting: TodoService}],
  templateUrl: './add-new-todo-item.component.html',
  styleUrl: './add-new-todo-item.component.scss'
})
export class AddNewTodoItemComponent implements OnInit {
  newTodoItemForm = new FormControl("", {
    nonNullable: true,
    validators: [Validators.required],
  })

  constructor(@Inject(TODO_SERVICE) private readonly todoService: ITodoService,  private dialog: MatDialog) {
  }

  todos$: Observable<ITodoItem[]> | undefined

  ngOnInit() {
    this.todos$ = this.todoService.todos$
  }

  addTodo(): void {
    if (this.newTodoItemForm.invalid) {
      return;
    }

    const todoTitle = this.newTodoItemForm.value.trim()

    if (this.todoService.hasTodoWithTitle(todoTitle)) {
      this.dialog.open(DialogComponent, dialogTodoItemNameAlreadyExists)
      return;
    }

    this.todoService.addTodo(this.newTodoItemForm.value);

    this.newTodoItemForm.reset();
  }

}
