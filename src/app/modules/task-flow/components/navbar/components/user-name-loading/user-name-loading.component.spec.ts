import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserNameLoadingComponent } from './user-name-loading.component';

describe('UserNameLoadingComponent', () => {
  let component: UserNameLoadingComponent;
  let fixture: ComponentFixture<UserNameLoadingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserNameLoadingComponent]
    });
    fixture = TestBed.createComponent(UserNameLoadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
