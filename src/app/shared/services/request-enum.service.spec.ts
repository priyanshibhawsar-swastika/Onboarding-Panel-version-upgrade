import { TestBed } from '@angular/core/testing';

import { RequestEnumService } from './request-enum.service';

describe('RequestEnumService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: RequestEnumService = TestBed.get(RequestEnumService);
    expect(service).toBeTruthy();
  });
});
