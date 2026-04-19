import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryBoxLoadingComponent } from './summary-box-loading.component';

describe('SummaryBoxLoadingComponent', () => {
  let component: SummaryBoxLoadingComponent;
  let fixture: ComponentFixture<SummaryBoxLoadingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SummaryBoxLoadingComponent]
    });
    fixture = TestBed.createComponent(SummaryBoxLoadingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
