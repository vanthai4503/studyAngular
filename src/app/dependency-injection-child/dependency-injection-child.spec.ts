import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DependencyInjectionChild } from './dependency-injection-child';

describe('DependencyInjectionChild', () => {
  let component: DependencyInjectionChild;
  let fixture: ComponentFixture<DependencyInjectionChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DependencyInjectionChild],
    }).compileComponents();

    fixture = TestBed.createComponent(DependencyInjectionChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
