import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { InstitutionUpdateRequest } from './institution-update-request';

describe('InstitutionUpdateRequest', () => {
  let component: InstitutionUpdateRequest;
  let fixture: ComponentFixture<InstitutionUpdateRequest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstitutionUpdateRequest],
    }).compileComponents();

    fixture = TestBed.createComponent(InstitutionUpdateRequest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
