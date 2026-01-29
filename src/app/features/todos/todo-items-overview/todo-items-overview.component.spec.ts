import {ComponentFixture, TestBed} from '@angular/core/testing';

import {TodoItemsOverviewComponent} from './todo-items-overview.component';
import {TODO_SERVICE} from '../../../core/model/interface/todo-service.interface';
import {of} from 'rxjs';
import {NgForOf, NgIf} from '@angular/common';
import {TodoItemStubComponent} from '../../../stubs/todo-item-stub/todo-item-stub.component';
import {ReactiveFormsModule} from '@angular/forms';

describe('TodoItemsOverviewComponent', () => {
  let component: TodoItemsOverviewComponent;
  let fixture: ComponentFixture<TodoItemsOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoItemsOverviewComponent],
      providers: [
        { provide: TODO_SERVICE, useValue: { todos$: of([]) } }
      ]
    })
      .overrideComponent(TodoItemsOverviewComponent, {
        set: {
          imports: [
            ReactiveFormsModule,
            TodoItemStubComponent,
            NgForOf,
            NgIf,
          ],
          providers: [
            { provide: TODO_SERVICE, useValue: { todos$: of([]) } }
          ]
        }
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
