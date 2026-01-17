import {DialogMessages} from '../const/dialog-messages.const';

export type DialogTitles = "Delete todo?" | "Name already exists"
export type DialogTypes = "DELETE TODO" | "NAME ALREADY EXISTS"
export type DialogTextContentType = Record<DialogTypes, {title: DialogTitles, message: DialogMessages }>
