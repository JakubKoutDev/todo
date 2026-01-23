import {Component, Inject, Input, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {MatInput} from '@angular/material/input';
import {NgIf} from '@angular/common';
import {TodoService} from '../service/todo-service.service';
import {Observable} from 'rxjs';
import {ITodoItem} from '../model/interface/todo-item.interface';
import {TodoItemStatus} from "../model/enum/todo-item-status.enum";
import {MatSnackBar} from "@angular/material/snack-bar";
import {MatDialog} from "@angular/material/dialog";
import {SnackbarMessages} from "../const/snackbar-messages.const";
import {SnackbarConfig} from "../const/snackbar-config.const";
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {DialogComponent} from '../dialog/dialog.component';
import {dialogConfirmDeleteTodoItem, dialogTodoItemNameAlreadyExists} from '../const/dialog-config.const';
import {ITodoService, TODO_SERVICE} from '../model/interface/todo-service.interface';

@Component({
  selector: 'app-todo-item',
  imports: [
    MatIcon,
    MatIconButton,
    MatInput,
    NgIf,
    ReactiveFormsModule,
  ],
  providers: [{provide: TODO_SERVICE, useExisting: TodoService}],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss'
})
export class TodoItemComponent implements OnInit {

  @Input({required: true}) todo!: ITodoItem

  titleControl = new FormControl('', {nonNullable: true});

  isEditing = false;

  todos$: Observable<ITodoItem[]> | undefined

  protected readonly TodoItemStatus = TodoItemStatus;

  constructor(@Inject(TODO_SERVICE) private readonly todoService: ITodoService, private readonly snackBar: MatSnackBar,
              private readonly dialog: MatDialog,) {
  }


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
    operation==="delete" ? this.snackBar.open(SnackbarMessages.DeleteTodo, "", SnackbarConfig) : this.snackBar.open(SnackbarMessages.CompleteTodo, "", SnackbarConfig)
  }

  startEditing(): void {
    if (this.todo.status === 'completed') return;
    this.isEditing = true;
    this.titleControl.setValue(this.todo.title);
  }

  saveTitle(): void {
    if (!this.isEditing) return;

    const newTitle = this.getTrimmedTitle();

    if (this.shouldCancelEditing(newTitle)) {
      this.stopEditing();
      return;
    }

    if (this.isDuplicateTitle(newTitle)) {
      this.showDuplicateTitleDialog();
      return; // stay in edit mode
    }

    this.updateTitle(newTitle);
    this.stopEditing();
  }

  private getTrimmedTitle(): string {
    return this.titleControl.value.trim();
  }

  private shouldCancelEditing(title: string): boolean {
    return title.length === 0;
  }

  private isDuplicateTitle(title: string): boolean {
    return this.todoService.hasTodoWithTitle(title, this.todo.id);
  }

  private updateTitle(title: string): void {
    this.todoService.updateTodoItemTitle(this.todo.id, title);
  }

  private stopEditing(): void {
    this.isEditing = false;
  }

  private showDuplicateTitleDialog(): void {
    this.dialog.open(DialogComponent, dialogTodoItemNameAlreadyExists);
  }

  toggleCompleted(): void {
    this.todoService.toggleCompleted(this.todo.id)
    this.showSnackbarMessage("complete")
  }
}
