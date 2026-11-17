import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RBHComponent } from './rbh.component';

describe('RBHComponent', () => {
  let component: RBHComponent;
  let fixture: ComponentFixture<RBHComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RBHComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RBHComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
