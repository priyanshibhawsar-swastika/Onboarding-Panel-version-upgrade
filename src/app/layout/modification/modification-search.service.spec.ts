import { TestBed } from '@angular/core/testing';

import { ModificationSearchService } from './modification-search.service';

describe('ModificationSearchService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: ModificationSearchService = TestBed.get(ModificationSearchService);
    expect(service).toBeTruthy();
  });
});
