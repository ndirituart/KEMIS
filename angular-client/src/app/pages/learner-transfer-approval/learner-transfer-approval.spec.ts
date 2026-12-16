import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { LearnerTransferApproval } from './learner-transfer-approval';

describe('LearnerTransferApproval', () => {
  let component: LearnerTransferApproval;
  let fixture: ComponentFixture<LearnerTransferApproval>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerTransferApproval],
      providers: [provideHttpClient(), provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap({}) } } }],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnerTransferApproval);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('only accepts incoming approvals and appeals outgoing rejections', () => {
    const http = TestBed.inject(HttpTestingController);
    const url = 'http://localhost:5215/api/LearnerTransfers/';
    const row = { transferId: 7, uli: 'TEST', status: 'Approved', awaitingAcceptance: true };
    http.expectOne(url + 'Incoming?includeDecided=true').flush([row]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Accept decision');
    component.openActionModal(component.transfers()[0], 'Accept');
    component.submitAction();
    http.expectOne(url + '7/Accept').flush({ ...row, awaitingAcceptance: false });
    component.loadTransfers('outgoing');
    http.expectOne(url + 'Outgoing').flush([{ ...row, status: 'Rejected', awaitingAcceptance: false }]);
    component.openActionModal(component.transfers()[0], 'Appeal');
    component.appealReason = 'Review new evidence';
    component.submitAction();
    const appeal = http.expectOne(url + '7/Appeal');
    expect(appeal.request.body.comments).toBe('Review new evidence');
    appeal.flush({ ...row, status: 'Pending', awaitingAcceptance: false });
    http.verify();
  });
});
