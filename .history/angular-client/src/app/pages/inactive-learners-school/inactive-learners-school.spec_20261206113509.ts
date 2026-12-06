import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { InactiveLearnersSchool } from './inactive-learners-school';

describe('InactiveLearnersSchool', () => {
  let component: InactiveLearnersSchool;
  let fixture: ComponentFixture<InactiveLearnersSchool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InactiveLearnersSchool],
    }).compileComponents();

    fixture = TestBed.createComponent(InactiveLearnersSchool);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
