import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AddNewTodoItemComponent} from './add-new-todo-item.component';
import {ITodoService, TODO_SERVICE} from '../app/core/model/interface/todo-service.interface';
import {of} from 'rxjs';
import {TodoService} from '../app/core/service/todo-service.service';
import {MatDialog} from '@angular/material/dialog';
import {DialogComponent} from '../app/features/dialogs/dialog/dialog.component';
import {DIALOG_TODO_ITEM_NAME_ALREADY_EXISTS} from '../app/const/dialog-config.const';

const TODO_SERVICE_MOCK: jasmine.SpyObj<ITodoService> = jasmine.createSpyObj('ITodoService', ['addTodo', 'hasTodoWithTitle'], {todos$: of([])})
const MAT_DIALOG_MOCK = {open: jasmine.createSpy("open")}

describe('AddNewTodoItemComponent', () => {
  let component: AddNewTodoItemComponent;
  let fixture: ComponentFixture<AddNewTodoItemComponent>;

  beforeEach(async () => {
    TODO_SERVICE_MOCK.addTodo.calls.reset();
    TODO_SERVICE_MOCK.hasTodoWithTitle.calls.reset();
    MAT_DIALOG_MOCK.open.calls.reset();

    await TestBed.configureTestingModule({
      imports: [AddNewTodoItemComponent],
      providers: [{provide: TODO_SERVICE, useValue: TODO_SERVICE_MOCK}, {provide: MatDialog, useValue: MAT_DIALOG_MOCK}]
    })
      .overrideComponent(AddNewTodoItemComponent, {set: {providers: [{provide: TODO_SERVICE, useValue: TODO_SERVICE_MOCK}]}})
      .compileComponents();

    fixture = TestBed.createComponent(AddNewTodoItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not add todo when form is invalid', () => {
    component.newTodoItemForm.setValue('')
    component.newTodoItemForm.markAsTouched()
    component.newTodoItemForm.updateValueAndValidity()

    component.addTodo()

    expect(TODO_SERVICE_MOCK.addTodo).not.toHaveBeenCalled()
    expect(MAT_DIALOG_MOCK.open).not.toHaveBeenCalled();
  });

  it("should open 'title already exists' dialog when title already exists", () => {
    TODO_SERVICE_MOCK.hasTodoWithTitle.and.returnValue(true)

    component.newTodoItemForm.setValue("Test")
    component.newTodoItemForm.updateValueAndValidity()

    component.addTodo()

    expect(MAT_DIALOG_MOCK.open).toHaveBeenCalledWith(DialogComponent, DIALOG_TODO_ITEM_NAME_ALREADY_EXISTS);

    expect(TODO_SERVICE_MOCK.addTodo).not.toHaveBeenCalled()
  });

  it('should add todo and reset form when title is valud and unique', () => {
    TODO_SERVICE_MOCK.hasTodoWithTitle.and.returnValue(false)
    component.newTodoItemForm.setValue('New todo')
    //
    component.addTodo()

    expect(TODO_SERVICE_MOCK.addTodo).toHaveBeenCalledWith("New todo")

    expect(component.newTodoItemForm.value).toBe("")
  });
});
