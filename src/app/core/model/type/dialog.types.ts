import {DIALOG_MESSAGES} from '../../../const/dialog-messages.const';
import {DIALOG_BUTTON_TEXT} from '../../../const/dialog-config.const';

export type DialogTitles = "Delete todo?" | "Name already exists"
export type DialogTypes = "DELETE TODO" | "NAME ALREADY EXISTS"
export type DialogTextContentType = Record<DialogTypes, {title: DialogTitles, message: DialogMessage }>
export type DialogMessage = typeof DIALOG_MESSAGES[keyof typeof DIALOG_MESSAGES]
export type DialogData = {title: string, message: DialogMessage, confirmText: DialogButtonText, cancelText?: DialogButtonText}
export type DialogConfig = {width: string, disableClose: boolean, data: DialogData}
type DialogButtonText = typeof DIALOG_BUTTON_TEXT[keyof typeof DIALOG_BUTTON_TEXT]
