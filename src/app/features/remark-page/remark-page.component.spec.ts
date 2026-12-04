import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RemarkPageComponent } from './remark-page.component';

describe('RemarkPageComponent', () => {
  let component: RemarkPageComponent;
  let fixture: ComponentFixture<RemarkPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RemarkPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RemarkPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
