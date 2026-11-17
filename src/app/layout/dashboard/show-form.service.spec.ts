import { TestBed, inject } from '@angular/core/testing';

import { ShowFormService } from './show-form.service';

describe('ShowFormService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ShowFormService]
    });
  });

  it('should be created', inject([ShowFormService], (service: ShowFormService) => {
    expect(service).toBeTruthy();
  }));
});
