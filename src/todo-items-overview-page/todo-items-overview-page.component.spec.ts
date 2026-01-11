import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoItemsOverviewPageComponent } from './todo-items-overview-page.component';

describe('TodoItemsOverviewComponent', () => {
  let component: TodoItemsOverviewPageComponent;
  let fixture: ComponentFixture<TodoItemsOverviewPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoItemsOverviewPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoItemsOverviewPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
