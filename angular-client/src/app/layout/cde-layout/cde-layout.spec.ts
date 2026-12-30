import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { CdeLayout } from './cde-layout';

describe('CdeLayout', () => {
  let component: CdeLayout;
  let fixture: ComponentFixture<CdeLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CdeLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(CdeLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
