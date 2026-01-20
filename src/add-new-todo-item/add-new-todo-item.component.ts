import {Component, OnInit} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {MatFormField, MatInput, MatLabel} from "@angular/material/input";
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {TodoService} from '../service/add-new-todo-item.service';
import {Observable} from 'rxjs';
import {ITodoItem} from '../model/interface/todo-item.interface';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {DialogComponent} from '../dialog/dialog.component';
import {dialogTodoItemNameAlreadyExists} from '../const/dialog-config.const';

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
  templateUrl: './add-new-todo-item.component.html',
  styleUrl: './add-new-todo-item.component.scss'
})
export class AddNewTodoItemComponent implements OnInit {
  newTodoItemForm = new FormControl("", {
    nonNullable: true,
    validators: [Validators.required],
  })

  constructor(private readonly todoService: TodoService, private dialog: MatDialog) {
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
