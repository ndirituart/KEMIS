import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { LearnerTransfer } from './learner-transfer';

describe('LearnerTransfer', () => {
  let component: LearnerTransfer;
  let fixture: ComponentFixture<LearnerTransfer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerTransfer],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnerTransfer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
