import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day14Day100 } from './day14-day100';

describe('Day14Day100', () => {
  let component: Day14Day100;
  let fixture: ComponentFixture<Day14Day100>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Day14Day100],
    }).compileComponents();

    fixture = TestBed.createComponent(Day14Day100);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
