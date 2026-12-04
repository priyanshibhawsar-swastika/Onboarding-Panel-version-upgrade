import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardianPanComponent } from './guardian-pan.component';

describe('GuardianPanComponent', () => {
  let component: GuardianPanComponent;
  let fixture: ComponentFixture<GuardianPanComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GuardianPanComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GuardianPanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
