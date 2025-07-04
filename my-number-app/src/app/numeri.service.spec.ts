import { TestBed } from '@angular/core/testing';

import { NumeriService } from './numeri.service';

describe('NumeriService', () => {
  let service: NumeriService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NumeriService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
