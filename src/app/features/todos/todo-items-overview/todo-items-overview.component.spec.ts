import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoItemsOverviewComponent } from './todo-items-overview.component';

describe('TodoItemsOverviewComponent', () => {
  let component: TodoItemsOverviewComponent;
  let fixture: ComponentFixture<TodoItemsOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoItemsOverviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoItemsOverviewComponent);
    component = fixture.componentInstance;

    component.filter = () => "All";
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
