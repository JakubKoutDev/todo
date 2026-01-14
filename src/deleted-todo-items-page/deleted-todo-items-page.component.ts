import { Component } from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';
import {ConfirmDeleteDialogComponent} from '../confirm-delete-dialog/confirm-delete-dialog.component';

@Component({
  selector: 'app-deleted-todo-items-page',
  imports: [],
  templateUrl: './deleted-todo-items-page.component.html',
  styleUrl: './deleted-todo-items-page.component.scss'
})
export class DeletedTodoItemsPageComponent {
  constructor(private readonly dialogRef: MatDialogRef<ConfirmDeleteDialogComponent>) {
  }

  confirm(){
    this.dialogRef.close(true);
  }

  cancel(){
    this.dialogRef.close(false);
  }
}
