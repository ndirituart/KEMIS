import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemLearners } from './system-learners';

describe('SystemLearners', () => {
  let component: SystemLearners;
  let fixture: ComponentFixture<SystemLearners>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemLearners],
    }).compileComponents();

    fixture = TestBed.createComponent(SystemLearners);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
