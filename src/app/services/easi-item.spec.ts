import { TestBed } from '@angular/core/testing';
import { EasiItemService } from './easi-item.service';
describe('Easiitem', () => {
  let service: EasiItemService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EasiItemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
