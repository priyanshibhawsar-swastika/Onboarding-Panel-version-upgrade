import { TestBed } from '@angular/core/testing';

import { CommonRequestService } from './common-request.service';

describe('CommonRequestService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: CommonRequestService = TestBed.get(CommonRequestService);
    expect(service).toBeTruthy();
  });
});
