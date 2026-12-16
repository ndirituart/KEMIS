import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { LearnerTransferApprovals } from './learner-transfer-approvals';

describe('LearnerTransferApprovals', () => {
  let component: LearnerTransferApprovals;
  let fixture: ComponentFixture<LearnerTransferApprovals>;
  let http: HttpTestingController;
  const url = 'http://localhost:5215/api/LearnerTransfers/Approvals';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearnerTransferApprovals],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(LearnerTransferApprovals);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('loads all statuses in one request and refreshes the selected transfer', () => {
    const records = ['Pending', 'Approved', 'Rejected'].map((status, requestId) => ({
      releasingSchoolDetails: {}, requestingSchoolDetails: {}, requestId, status, learnerName: 'Test Learner'
    }));
    http.expectOne(url).flush(records);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(3);
    component.openDetailsModal(component.transfers[1]);
    http.expectOne(url + '/1').flush({ transfer: { ...records[1], decisionComments: 'Reviewed' }, activities: [], reviewers: [] });
    expect(component.selectedTransfer?.decisionComments).toBe('Reviewed');
    expect(component.showDetailsModal).toBe(true);
  });

  it('distinguishes denied access from an empty list and allows retry', () => {
    http.expectOne(url).flush(null, { status: 403, statusText: 'Forbidden' });
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('No Records');
    fixture.nativeElement.querySelector('[role="alert"] button').click();
    http.expectOne(url).flush([]);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No Records');
  });
});
