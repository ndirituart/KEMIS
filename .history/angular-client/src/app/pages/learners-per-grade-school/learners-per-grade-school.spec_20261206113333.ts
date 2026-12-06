import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { LearnersPerGradeSchool } from './learners-per-grade-school';

describe('LearnersPerGradeSchool', () => {
  let component: LearnersPerGradeSchool;
  let fixture: ComponentFixture<LearnersPerGradeSchool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnersPerGradeSchool],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnersPerGradeSchool);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
