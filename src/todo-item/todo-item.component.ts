import {Component, Input, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {MatInput} from '@angular/material/input';
import {NgIf} from '@angular/common';
import {TodoService} from '../service/add-new-todo-item.service';
import {Observable} from 'rxjs';
import {ITodoItem} from '../model/interface/todo-item.interface';
import {TodoItemStatus} from "../model/enum/todo-item-status.enum";
import {MatSnackBar} from "@angular/material/snack-bar";
import {MatDialog} from "@angular/material/dialog";
import {ConfirmDeleteDialogComponent} from "../confirm-delete-dialog/confirm-delete-dialog.component";
import {SnackbarMessages} from "../const/snackbar-messages.const";
import {SnackbarConfig} from "../const/snackbar-config.const";
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {DialogComponent} from '../dialog/dialog.component';
import {DialogMessages} from '../const/dialog-messages.const';
import {dialogConfirmDeleteTodoItem, dialogTodoItemNameAlreadyExists} from '../const/dialog-config.const';

@Component({
  selector: 'app-todo-item',
  imports: [
    MatIcon,
    MatIconButton,
    MatInput,
    NgIf,
    ReactiveFormsModule,
  ],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss'
})
export class TodoItemComponent implements OnInit {
  @Input({required: true}) todo!: ITodoItem
  titleControl = new FormControl('', {nonNullable: true});
  public isEditing = false;

  constructor(private readonly todoService: TodoService, private readonly snackBar: MatSnackBar,
              private readonly dialog: MatDialog,) {
  }

  todos$: Observable<ITodoItem[]> | undefined

  ngOnInit() {
    this.todos$ = this.todoService.todos$
  }

  onTodoItemDelete() {
    this.showDeleteTodoConfirmationDialog().afterClosed().subscribe(result => {
      if (!result) return
      this.deleteTodo()
      this.showSnackbarMessage("delete")
    })
  }

  deleteTodo() {
    this.todoService.deleteTodo(this.todo.id)
  }

  showDeleteTodoConfirmationDialog() {
    return this.dialog.open(DialogComponent, dialogConfirmDeleteTodoItem)
  }

  showSnackbarMessage(operation: "delete" | "complete") {
    if (operation === "delete") this.snackBar.open(SnackbarMessages.DeleteTodo, "", SnackbarConfig)
    else if (operation === "complete") this.snackBar.open(SnackbarMessages.CompleteTodo, "", SnackbarConfig)

  }

  protected readonly TodoItemStatus = TodoItemStatus;

  startEditing(): void {
    if (this.todo.status === 'completed') return;
    this.isEditing = true;
    this.titleControl.setValue(this.todo.title);
  }

  saveTitle(): void {
    if (!this.isEditing) return;

    const newTitle = this.titleControl.value.trim();

    if (!newTitle) {
      this.isEditing = false;
      return
    }

    if (this.todoService.hasTodoWithTitle(newTitle, this.todo.id)) {
      this.dialog.open(DialogComponent, dialogTodoItemNameAlreadyExists)

      // Returning so user stays in edit mode
      return;
    }
    this.todoService.updateTodoItemTitle(this.todo.id, this.titleControl.value);
    this.isEditing = false;
  }
}
