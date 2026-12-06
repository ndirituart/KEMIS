import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { LearnerTransferApproval } from './learner-transfer-approval';

describe('LearnerTransferApproval', () => {
  let component: LearnerTransferApproval;
  let fixture: ComponentFixture<LearnerTransferApproval>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerTransferApproval],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnerTransferApproval);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
