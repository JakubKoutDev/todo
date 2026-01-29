import { TodoService } from './todo-service.service';
import {ITodoItem} from '../model/interface/todo-item.interface';
import {TestBed} from '@angular/core/testing';
import {APP_STORAGE} from '../model/interface/app-storage.interface';
import {STORAGE_MOCK} from '../../shared/tests/storage-mock.const';

function getTodos(service: TodoService){
  let todos: ITodoItem[] = []
  service.todos$.subscribe(value => todos = value).unsubscribe()
  return todos
}


describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{provide: APP_STORAGE, useValue: STORAGE_MOCK}]
    })
    localStorage.clear()
    service = TestBed.inject(TodoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add todo with trimmed title and status: active to the todo list', () => {
    service.addTodo("Test")

    const currentTodos = getTodos(service)

    expect(currentTodos.length).toBe(1)
    expect(currentTodos[0].id).toBe(1)
    expect(currentTodos[0].title).toBe("Test")
    expect(currentTodos[0].status).toBe("active")
  });

  it('should not add todo when title is empty or whitespace', () => {
    service.addTodo(" ")

    const currentTodos = getTodos(service)

    expect(currentTodos.length).toBe(0)
  });

  it('should increment todo item ID by one', () => {
    service.addTodo("First")
    service.addTodo("Second")

    const currentTodos = getTodos(service)

    expect(currentTodos[0].id).toBe(1)
    expect(currentTodos[1].id).toBe(2)
  });

  it('should mark todo as deleted based on provided todo item ID', () => {
    service.addTodo("Test")

    const todo = getTodos(service)[0]
    service.deleteTodo(todo.id)

    const updatedTodo = getTodos(service)[0]
    expect(updatedTodo.status).toBe("deleted")
  });

  it('should update todo item title when unique and non-empty value is provided', () => {
    service.addTodo("Old title")

    const todo = getTodos(service)[0]

    service.updateTodoItemTitle(todo.id, "New title")

    const renamedTodo = getTodos(service)[0]
    expect(renamedTodo.title).toBe("New title")
  });

  it('should not update todo item title when empty value is provided', () => {
    service.addTodo("Original")

    const todo = getTodos(service)[0]

    service.updateTodoItemTitle(todo.id, " ")

    const renamedTodo = getTodos(service)[0]
    expect(renamedTodo.title).toBe("Original")
  });

  it('should toggle todo item state between completed and active', () => {
    service.addTodo("Title")

    const todo = getTodos(service)[0]

    service.toggleCompleted(todo.id)
    expect(getTodos(service)[0].status).toBe("completed")

    service.toggleCompleted(todo.id)
    expect(getTodos(service)[0].status).toBe("active")
  });


  it('should return true if, when renaming todo item, the new title already exists', () => {
    service.addTodo("Test")
    const result = service.hasTodoWithTitle('Test');
    expect(result).toBeTrue()
  });

  it('should return true when todo titles match case-insensitively', () => {
    service.addTodo('Test');

    const result = service.hasTodoWithTitle('test');

    expect(result).toBeTrue();
  });

  it('should return true if titles match while ignoring leading and trailing whitespace', () => {
    service.addTodo('Test');

    const result = service.hasTodoWithTitle('  Test  ');

    expect(result).toBeTrue();
  });

  it('should return false when no todo with the given title exists', () => {
    service.addTodo('Test');

    const result = service.hasTodoWithTitle('Hello world');

    expect(result).toBeFalse();
  });


  it('should return false for found todos with matching titles but with status "deleted" ', () => {
    service.addTodo('Test');
    const todo = getTodos(service)[0];

    service.deleteTodo(todo.id);

    const result = service.hasTodoWithTitle('Test');

    expect(result).toBeFalse();
  });

  it('should return false when ignoring the excluded id when checking for duplicates', () => {
    service.addTodo('Test');
    const todo = getTodos(service)[0];

    const result = service.hasTodoWithTitle('Test', todo.id);

    expect(result).toBeFalse();
  });

  it('should detect duplicate title when another todo has the same title while providing id to exclude', () => {
    service.addTodo('Test 1');
    service.addTodo('Test 2');

    const todos = getTodos(service);
    const secondTodo = todos[1];

    const result = service.hasTodoWithTitle('Test 1', secondTodo.id);

    expect(result).toBeTrue();
  });


});

