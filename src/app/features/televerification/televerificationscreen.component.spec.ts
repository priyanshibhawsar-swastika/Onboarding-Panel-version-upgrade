import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TeleverificationscreenComponent } from './televerificationscreen.component';

describe('TeleverificationscreenComponent', () => {
  let component: TeleverificationscreenComponent;
  let fixture: ComponentFixture<TeleverificationscreenComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TeleverificationscreenComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TeleverificationscreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
