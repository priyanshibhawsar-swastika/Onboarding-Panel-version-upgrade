import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyMpinComponent } from './verify-mpin.component';

describe('VerifyMpinComponent', () => {
  let component: VerifyMpinComponent;
  let fixture: ComponentFixture<VerifyMpinComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VerifyMpinComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VerifyMpinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
