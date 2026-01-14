import {Component, Input, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {MatInput} from '@angular/material/input';
import { NgIf} from '@angular/common';
import {TodoService} from '../service/add-new-todo-item.service';
import {Observable} from 'rxjs';
import {ITodoItem} from '../model/interface/todo-item.interface';
import {TodoItemStatus} from "../model/enum/todo-item-status.enum";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-todo-item',
  imports: [
    MatIcon,
    MatIconButton,
    MatInput,
    NgIf,
  ],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss'
})
export class TodoItemComponent implements OnInit{
  @Input({required:true}) todo!: ITodoItem

  public isEditing = false;

  constructor(private readonly todoService: TodoService, private readonly snackBar: MatSnackBar) {
  }
  todos$: Observable<ITodoItem[]> | undefined

  ngOnInit() {
    this.todos$ = this.todoService.todos$
  }

  deleteTodo(){
    this.todoService.deleteTodo(this.todo.id)
    this.snackBar.open("Todo item deleted. It can be found on the 'Deleted' page", "", {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
    })
  }

  protected readonly TodoItemStatus = TodoItemStatus;
}
