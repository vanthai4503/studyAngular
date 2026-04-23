import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentChildContentChildren } from './content-child-content-children';

describe('ContentChildContentChildren', () => {
  let component: ContentChildContentChildren;
  let fixture: ComponentFixture<ContentChildContentChildren>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentChildContentChildren],
    }).compileComponents();

    fixture = TestBed.createComponent(ContentChildContentChildren);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
