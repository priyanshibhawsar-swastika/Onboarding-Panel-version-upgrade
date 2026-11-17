import { TestBed } from '@angular/core/testing';

import { DepartmentRedirectionService } from './department-redirection.service';

describe('DepartmentRedirectionService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: DepartmentRedirectionService = TestBed.get(DepartmentRedirectionService);
    expect(service).toBeTruthy();
  });
});
