import {DialogTitles} from '../dialog.types';

export interface IDialogData {
  title: DialogTitles;
  message: string;
  confirmText?: string;
  cancelText?: string;
}
