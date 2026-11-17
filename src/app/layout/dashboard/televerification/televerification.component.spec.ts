import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TeleverificationComponent } from './televerification.component';

describe('TeleverificationComponent', () => {
  let component: TeleverificationComponent;
  let fixture: ComponentFixture<TeleverificationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TeleverificationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TeleverificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
