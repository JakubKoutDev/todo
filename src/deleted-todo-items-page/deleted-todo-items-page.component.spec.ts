import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeletedTodoItemsPageComponent } from './deleted-todo-items-page.component';

describe('DeletedTodoItemsPageComponent', () => {
  let component: DeletedTodoItemsPageComponent;
  let fixture: ComponentFixture<DeletedTodoItemsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeletedTodoItemsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeletedTodoItemsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
