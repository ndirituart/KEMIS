import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemUsers } from './system-users';

describe('SystemUsers', () => {
  let component: SystemUsers;
  let fixture: ComponentFixture<SystemUsers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemUsers],
    }).compileComponents();

    fixture = TestBed.createComponent(SystemUsers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
