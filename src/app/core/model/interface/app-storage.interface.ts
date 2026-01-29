import {InjectionToken} from '@angular/core';

export interface IAppStorage{
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export const APP_STORAGE = new InjectionToken<IAppStorage>('APP_STORAGE')
