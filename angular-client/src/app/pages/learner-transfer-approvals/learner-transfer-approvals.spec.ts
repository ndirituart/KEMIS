import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnerTransferApprovals } from './learner-transfer-approvals';

describe('LearnerTransferApprovals', () => {
  let component: LearnerTransferApprovals;
  let fixture: ComponentFixture<LearnerTransferApprovals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerTransferApprovals],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnerTransferApprovals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
