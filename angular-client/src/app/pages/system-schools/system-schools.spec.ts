import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemSchools } from './system-schools';

describe('SystemSchools', () => {
  let component: SystemSchools;
  let fixture: ComponentFixture<SystemSchools>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemSchools],
    }).compileComponents();

    fixture = TestBed.createComponent(SystemSchools);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
