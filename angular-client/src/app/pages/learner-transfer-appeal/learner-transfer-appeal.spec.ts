import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearnerTransferAppeal } from './learner-transfer-appeal';

describe('LearnerTransferAppeal', () => {
  let component: LearnerTransferAppeal;
  let fixture: ComponentFixture<LearnerTransferAppeal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerTransferAppeal],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnerTransferAppeal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
