import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FutureTodoItemsPageComponent } from './future-todo-items-page.component';

describe('FutureTodoItemsPageComponent', () => {
  let component: FutureTodoItemsPageComponent;
  let fixture: ComponentFixture<FutureTodoItemsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FutureTodoItemsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FutureTodoItemsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
