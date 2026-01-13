import {Component, Input, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {MatInput} from '@angular/material/input';
import {AsyncPipe, NgForOf, NgIf} from '@angular/common';
import {TodoService} from '../service/add-new-todo-item.service';
import {Observable} from 'rxjs';
import {ITodoItem} from '../model/interface/todo-item.interface';

@Component({
  selector: 'app-todo-item',
  imports: [
    MatIcon,
    MatIconButton,
    MatInput,
    NgIf,
    AsyncPipe,
    NgForOf
  ],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss'
})
export class TodoItemComponent implements OnInit{
  public isEditing = false;

  constructor(private readonly todoService: TodoService) {
  }
  todos$: Observable<ITodoItem[]> | undefined

  ngOnInit() {
    this.todos$ = this.todoService.todos$
  }
}
