import {DIALOG_MESSAGES} from './dialog-messages.const';
import {DialogConfig, DialogTextContentType} from '../core/model/type/dialog.types';

export const DIALOG_DEFAULTS = {
  width: "300px",
  disableClose: true,
} as const

export const DIALOG_BUTTON_TEXT = {
  delete: "Delete",
  cancel: "Cancel",
  ok: "OK",
} as const


const DIALOG_TEXT_CONTENT: DialogTextContentType = {
  'DELETE TODO': {title: "Delete todo?", message: DIALOG_MESSAGES.DELETE_TODO_ITEM_CONFIRMATION},
  'NAME ALREADY EXISTS': {title: "Name already exists", message: DIALOG_MESSAGES.TODO_ITEM_NAME_ALREADY_EXISTS}
} as const


export const DIALOG_CONFIRM_DELETE_ITEM: DialogConfig = {
  width: DIALOG_DEFAULTS.width,
  disableClose: DIALOG_DEFAULTS.disableClose,
  data: {
    title: DIALOG_TEXT_CONTENT["DELETE TODO"].title,
    message: DIALOG_TEXT_CONTENT["DELETE TODO"].message,
    confirmText: DIALOG_BUTTON_TEXT.delete,
    cancelText: DIALOG_BUTTON_TEXT.cancel,
  }
} as const


export const DIALOG_TODO_ITEM_NAME_ALREADY_EXISTS: DialogConfig = {
  width: DIALOG_DEFAULTS.width,
  disableClose: DIALOG_DEFAULTS.disableClose,
  data: {
    title: DIALOG_TEXT_CONTENT["NAME ALREADY EXISTS"].title,
    message: DIALOG_TEXT_CONTENT["NAME ALREADY EXISTS"].message,
    confirmText: DIALOG_BUTTON_TEXT.ok,
  }
} as const


