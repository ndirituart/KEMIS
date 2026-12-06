import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { LearnerAdmission } from './learner-admission';

describe('LearnerAdmission', () => {
  let component: LearnerAdmission;
  let fixture: ComponentFixture<LearnerAdmission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerAdmission],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnerAdmission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
