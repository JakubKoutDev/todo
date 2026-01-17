import {DialogMessages} from './dialog-messages.const';
import { DialogTextContentType} from '../model/dialog.types';

const width = "300px"
const disableClose = true;
const deleteButtonText = "Delete"
const cancelButtonText = "Cancel"
const okButtonText = "OK"

const DialogTextContent: DialogTextContentType = {
  'DELETE TODO': {title: "Delete todo?", message: DialogMessages.DeleteTodoItemConfirmation},
  'NAME ALREADY EXISTS': {title: "Name already exists", message: DialogMessages.TodoItemNameAlreadyExists}
}


export const dialogConfirmDeleteTodoItem = {
  width: width, disableClose: disableClose, data: {
    title: DialogTextContent["DELETE TODO"].title,
    message: DialogTextContent["DELETE TODO"].message,
    confirmText: deleteButtonText,
    cancelText: cancelButtonText,
  }
}

export const dialogTodoItemNameAlreadyExists = {
  width: width, disableClose: disableClose, data: {
    title: DialogTextContent["NAME ALREADY EXISTS"].title,
    message: DialogTextContent["NAME ALREADY EXISTS"].message,
    confirmText: okButtonText,
  }
}

