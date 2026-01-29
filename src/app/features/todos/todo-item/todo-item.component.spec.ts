import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoItemComponent } from './todo-item.component';
import {APP_STORAGE} from '../../../core/model/interface/app-storage.interface';
import {STORAGE_MOCK} from '../../../shared/tests/storage-mock.const';

describe('TodoItemComponent', () => {
  let component: TodoItemComponent;
  let fixture: ComponentFixture<TodoItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoItemComponent],
      providers: [{provide: APP_STORAGE, useValue: STORAGE_MOCK}],
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoItemComponent);
    component = fixture.componentInstance;

    // This @Input is required for the component, so i am providing it here for the tests
    // since the "todoo" property evaluates to undefined initially, which causes the tests to fail
    component.todo = {
      id: 1,
      title: 'Test todo',
      status: 'active'
    };

    fixture.detectChanges();
  });

  it('should create with todo @Input', () => {
    expect(component).toBeTruthy();
  });
});
