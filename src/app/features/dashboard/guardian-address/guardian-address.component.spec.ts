import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardianAddressComponent } from './guardian-address.component';

describe('GuardianAddressComponent', () => {
  let component: GuardianAddressComponent;
  let fixture: ComponentFixture<GuardianAddressComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GuardianAddressComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GuardianAddressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
