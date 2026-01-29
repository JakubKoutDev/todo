import {IAppStorage} from '../../core/model/interface/app-storage.interface';

export const STORAGE_MOCK: IAppStorage = {
  getItem: jasmine.createSpy().and.returnValue(null),
  setItem: jasmine.createSpy()
}
