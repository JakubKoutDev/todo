import {Component, Inject, Input, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {MatInput} from '@angular/material/input';
import {NgIf} from '@angular/common';
import {Observable} from 'rxjs';
import {MatSnackBar} from "@angular/material/snack-bar";
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ITodoService, TODO_SERVICE} from '../../../core/model/interface/todo-service.interface';
import {TodoService} from '../../../core/service/todo-service.service';
import {ITodoItem} from '../../../core/model/interface/todo-item.interface';
import {DialogComponent} from '../../dialogs/dialog/dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {SNACKBAR_MESSAGES,} from '../../../const/snackbar-messages.const';
import {SNACKBAR_CONFIG} from '../../../const/snackbar-config.const';
import {SnackbarMessageKey} from '../../../core/model/type/snackbar.types';
import {TODO_STATUS} from '../../../const/todo-status.const';
import {DIALOG_CONFIRM_DELETE_ITEM, DIALOG_TODO_ITEM_NAME_ALREADY_EXISTS} from '../../../const/dialog-config.const';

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
    return this.dialog.open(DialogComponent, DIALOG_CONFIRM_DELETE_ITEM)
  }

  showSnackbarMessage(operation: "delete" | "complete") {
    const message: SnackbarMessageKey = operation==="delete" ? "todoDeleted" : "todoCompleted"
    this.snackBar.open(SNACKBAR_MESSAGES[message],"", SNACKBAR_CONFIG)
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
    this.dialog.open(DialogComponent, DIALOG_TODO_ITEM_NAME_ALREADY_EXISTS);
  }

  toggleCompleted(): void {
    this.todoService.toggleCompleted(this.todo.id)
    this.showSnackbarMessage("complete")
  }

  get isTodoCompleted(){
    console.log(this.todo.status === TODO_STATUS.COMPLETED, this.todo.status)
    return this.todo.status === TODO_STATUS.COMPLETED
  //
  }
}
