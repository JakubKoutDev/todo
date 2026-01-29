import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoItemStubComponent } from './todo-item-stub.component';

describe('TodoItemStubComponent', () => {
  let component: TodoItemStubComponent;
  let fixture: ComponentFixture<TodoItemStubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoItemStubComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoItemStubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
