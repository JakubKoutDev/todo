import {ITodoService} from '../../core/model/interface/todo-service.interface';
import {of} from 'rxjs';

export const TODO_SERVICE_MOCK: jasmine.SpyObj<ITodoService> = jasmine.createSpyObj('ITodoService', ['addTodo', 'hasTodoWithTitle'], {todos$: of([])})
