import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { afterEach, describe, beforeEach, it, expect } from 'vitest';
import { HeadOfInstitution } from './head-of-institution';

describe('HeadOfInstitution', () => {
  let component: HeadOfInstitution;
  let fixture: ComponentFixture<HeadOfInstitution>;
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeadOfInstitution],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeadOfInstitution);
    component = fixture.componentInstance;
    httpTestingController = TestBed.inject(HttpTestingController);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpTestingController.verify();
    localStorage.removeItem('institutionId');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads live gender statistics for the logged-in institution', () => {
    localStorage.setItem('institutionId', '42');
    fixture.detectChanges();

    httpTestingController.expectOne(
      'http://localhost:5215/api/BasicEducation/GetSchool/42'
    ).flush({});
    httpTestingController.expectOne(
      'http://localhost:5215/api/Learners/institution/42/gender-stats'
    ).flush({
      totalLearners: 10,
      boys: 6,
      girls: 4,
      boysPercentage: 60,
      girlsPercentage: 40,
    });

    fixture.detectChanges();

    expect(component.schoolData.gender).toEqual({
      male: 6,
      female: 4,
      malePercentage: 60,
    });
    expect(fixture.nativeElement.querySelector('.donut-chart').style.background)
      .toContain('60%');
  });
});
