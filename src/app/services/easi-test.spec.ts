import { TestBed } from '@angular/core/testing';

import { EasiTestService } from './easi-test.service';

describe('Easitest', () => {
  let service: EasiTestService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EasiTestService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
