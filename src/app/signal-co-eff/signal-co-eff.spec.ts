import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalCoEff } from './signal-co-eff';

describe('SignalCoEff', () => {
  let component: SignalCoEff;
  let fixture: ComponentFixture<SignalCoEff>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalCoEff],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalCoEff);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
