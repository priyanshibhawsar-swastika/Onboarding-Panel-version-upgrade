import { TestBed } from '@angular/core/testing';

import { SingnalRService } from './singnal-r.service';

describe('SingnalRService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: SingnalRService = TestBed.get(SingnalRService);
    expect(service).toBeTruthy();
  });
});
