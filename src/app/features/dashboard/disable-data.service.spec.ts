import { TestBed, inject } from '@angular/core/testing';

import { DisableDataService } from './disable-data.service';

describe('DisableDataService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DisableDataService]
    });
  });

  it('should be created', inject([DisableDataService], (service: DisableDataService) => {
    expect(service).toBeTruthy();
  }));
});
