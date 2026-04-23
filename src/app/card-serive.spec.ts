import { TestBed } from '@angular/core/testing';

import { CardSerive } from './card-serive';

describe('CardSerive', () => {
  let service: CardSerive;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CardSerive);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
