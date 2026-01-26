import {DialogTitles} from '../type/dialog.types';

export interface IDialogData {
  title: DialogTitles;
  message: string;
  confirmText?: string;
  cancelText?: string;
}
