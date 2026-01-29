import {Component, Input} from '@angular/core';
import {ITodoItem} from '../../core/model/interface/todo-item.interface';

@Component({
  selector: 'app-todo-item-stub',
  imports: [],
  templateUrl: './todo-item-stub.component.html',
  styleUrl: './todo-item-stub.component.scss'
})
export class TodoItemStubComponent {
@Input() todo!: ITodoItem
}
