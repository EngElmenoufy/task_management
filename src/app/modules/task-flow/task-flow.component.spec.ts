import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskFlowComponent } from './task-flow.component';

describe('TaskFlowComponent', () => {
  let component: TaskFlowComponent;
  let fixture: ComponentFixture<TaskFlowComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TaskFlowComponent]
    });
    fixture = TestBed.createComponent(TaskFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
