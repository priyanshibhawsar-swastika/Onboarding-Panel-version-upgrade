import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDescComponent } from './form-desc.component';

describe('FormDescComponent', () => {
  let component: FormDescComponent;
  let fixture: ComponentFixture<form autocomplete="off" DescComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FormDescComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FormDescComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
