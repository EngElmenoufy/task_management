import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskLoadingComponent } from './task-loading.component';

describe('TaskLoadingComponent', () => {
  let component: TaskLoadingComponent;
  let fixture: ComponentFixture<TaskLoadingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TaskLoadingComponent]
    });
    fixture = TestBed.createComponent(TaskLoadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
