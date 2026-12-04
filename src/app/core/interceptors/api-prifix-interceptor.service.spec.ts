import { TestBed } from '@angular/core/testing';

import { ApiPrifixInterceptorService } from './api-prifix-interceptor.service';

describe('ApiPrifixInterceptorService', () => {
  let service: ApiPrifixInterceptorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiPrifixInterceptorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
