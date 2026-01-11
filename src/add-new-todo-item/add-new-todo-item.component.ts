import { Component } from '@angular/core';
import {MatButton} from "@angular/material/button";
import {MatFormField, MatInput, MatLabel} from "@angular/material/input";
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-add-new-todo-item',
  imports: [
    MatButton,
    MatFormField,
    MatInput,
    MatLabel,
    MatFormField,
    ReactiveFormsModule
  ],
  templateUrl: './add-new-todo-item.component.html',
  styleUrl: './add-new-todo-item.component.scss'
})
export class AddNewTodoItemComponent {
  newTodoItemForm = new FormControl("", {
    nonNullable: true,
    validators: [Validators.required],
  })
}
