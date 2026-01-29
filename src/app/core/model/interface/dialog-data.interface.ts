import {DialogTitles} from '../type/dialog.type';

export interface IDialogData {
  title: DialogTitles;
  message: string;
  confirmText?: string;
  cancelText?: string;
}
