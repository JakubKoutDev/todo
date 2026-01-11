import { Component } from '@angular/core';
import {MatButton} from "@angular/material/button";
import {MatFormField, MatInput, MatLabel} from "@angular/material/input";

@Component({
  selector: 'app-add-new-todo-item',
  imports: [
    MatButton,
    MatFormField,
    MatInput,
    MatLabel,
    MatFormField
  ],
  templateUrl: './add-new-todo-item.component.html',
  styleUrl: './add-new-todo-item.component.scss'
})
export class AddNewTodoItemComponent {

}
