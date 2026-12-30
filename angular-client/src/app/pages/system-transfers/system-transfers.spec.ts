import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemTransfers } from './system-transfers';

describe('SystemTransfers', () => {
  let component: SystemTransfers;
  let fixture: ComponentFixture<SystemTransfers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemTransfers],
    }).compileComponents();

    fixture = TestBed.createComponent(SystemTransfers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
