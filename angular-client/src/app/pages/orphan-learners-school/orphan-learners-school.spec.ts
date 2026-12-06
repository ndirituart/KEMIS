import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { OrphanLearnersSchool } from './orphan-learners-school';

describe('OrphanLearnersSchool', () => {
  let component: OrphanLearnersSchool;
  let fixture: ComponentFixture<OrphanLearnersSchool>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrphanLearnersSchool],
    }).compileComponents();

    fixture = TestBed.createComponent(OrphanLearnersSchool);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
