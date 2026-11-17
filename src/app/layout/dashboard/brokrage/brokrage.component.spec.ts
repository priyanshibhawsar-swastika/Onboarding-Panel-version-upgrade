import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BrokrageComponent } from './brokrage.component';

describe('BrokrageComponent', () => {
  let component: BrokrageComponent;
  let fixture: ComponentFixture<BrokrageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BrokrageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BrokrageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
