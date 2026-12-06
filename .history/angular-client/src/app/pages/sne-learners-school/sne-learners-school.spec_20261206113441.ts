import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { SneLearnersSchool } from './sne-learners-school';

describe('SneLearnersSchool', () => {
  let component: SneLearnersSchool;
  let fixture: ComponentFixture<SneLearnersSchool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SneLearnersSchool],
    }).compileComponents();

    fixture = TestBed.createComponent(SneLearnersSchool);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
