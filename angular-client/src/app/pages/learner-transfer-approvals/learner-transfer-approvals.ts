import { Component, Input, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

interface SchoolDetails {
  county: string;
  subCounty: string;
  institutionType: string;
}

interface TransferRequest {
  requestId: number;
  uli: string;
  learnerName: string;
  releasingSchool: string;
  requestedSchool: string;
  releasingSchoolDetails: SchoolDetails;
  requestingSchoolDetails: SchoolDetails;
  requestDate: string;
  status: string;
  requestComments: string | null;
  decisionComments: string | null;
  appealReason: string | null;
  assignedTo: string | null;
  awaitingAcceptance: boolean;
  acceptedAt: string | null;
}

interface ReviewDetails {
  transfer: TransferRequest;
  activities: { action: string; author: string; note: string | null; createdAt: string }[];
  reviewers: { userId: number; fullName: string; role: string; county: string; subCounty: string }[];
}

@Component({
  selector: 'app-learner-transfer-approvals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './learner-transfer-approvals.html',
  styleUrl: './learner-transfer-approvals.css'
})
export class LearnerTransferApprovals implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  private readonly approvalsUrl = 'http://localhost:5215/api/LearnerTransfers/Approvals';
  transfers: TransferRequest[] = [];
  loadError = '';
  loadingDetails = false;
  isLoading = true;
  tableSearch = '';

  // Modal States
  showDetailsModal = false;
  showDecisionModal = false;
  showCommentModal = false;

  selectedTransfer: TransferRequest | null = null;
  decisionType: 'Approved' | 'Rejected' | null = null;
  decisionComment = '';
  newCommentText = '';

  @Input() appealsOnly = false;
  saving = false;
  reviewers: ReviewDetails['reviewers'] = [];
  activities: ReviewDetails['activities'] = [];
  reviewerId: number | null = null;

  get visibleTransfers() {
    const term = this.tableSearch.trim().toLowerCase();
    return this.transfers.filter(t => (!this.appealsOnly || t.appealReason) &&
      [t.uli, t.learnerName, t.releasingSchool, t.requestedSchool, t.assignedTo, t.status]
        .some(value => value?.toLowerCase().includes(term)));
  }

  ngOnInit() {
    this.fetchTransfers();
  }

  fetchTransfers() {
    this.isLoading = true;
    this.loadError = '';
    this.http.get<TransferRequest[]>(this.approvalsUrl).subscribe({
      next: transfers => {
        this.transfers = transfers;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: err => {
        this.isLoading = false;
        this.loadError = err.status === 403
          ? 'Check your director role and assigned county or subcounty.'
          : err.status === 401 ? 'Please sign in again.' : 'Unable to load transfer requests.';
        this.cdr.markForCheck();
      }
    });
  }

  openDetailsModal(transfer: TransferRequest) {
    this.loadingDetails = true;
    this.http.get<ReviewDetails>(this.approvalsUrl + '/' + transfer.requestId).subscribe({
      next: details => {
        this.loadingDetails = false;
        this.selectedTransfer = details.transfer;
        this.reviewers = details.reviewers;
        this.activities = details.activities;
        this.reviewerId = null;
        this.showDetailsModal = true;
        this.cdr.markForCheck();
      },
      error: () => {
        this.loadingDetails = false;
        this.notification.showError('Unable to load this transfer request.');
        this.cdr.markForCheck();
      }
    });
  }

  openCommentModal(transfer: TransferRequest) {
    this.selectedTransfer = transfer;
    this.newCommentText = '';
    this.showCommentModal = true;
  }

  openDecisionModal(transfer: TransferRequest, type: 'Approved' | 'Rejected') {
    this.selectedTransfer = transfer;
    this.decisionType = type;
    this.decisionComment = '';
    this.showDecisionModal = true;
  }

  closeModals() {
    if (this.saving) return;
    this.showDetailsModal = false;
    this.showDecisionModal = false;
    this.showCommentModal = false;
    this.selectedTransfer = null;
  }

  submitDecision() {
    if (this.decisionType) {
      this.save('Decision', { decision: this.decisionType, comments: this.decisionComment.trim() });
    }
  }

  saveComment() {
    const comments = this.newCommentText.trim();
    if (comments) this.save('Comments', { comments });
  }

  assignReviewer() {
    if (this.reviewerId) this.save('Assign', { userId: this.reviewerId });
  }

  private save(action: 'Decision' | 'Comments' | 'Assign', body: object) {
    if (!this.selectedTransfer || this.saving) return;
    this.saving = true;
    const url = 'http://localhost:5215/api/LearnerTransfers/' + this.selectedTransfer.requestId + '/' + action;
    this.http.post(url, body).subscribe({
      next: () => {
        this.saving = false;
        this.closeModals();
        this.notification.showSuccess({ Decision: 'Decision recorded.', Comments: 'Comment saved.', Assign: 'Reviewer assigned.' }[action]);
        this.fetchTransfers();
        this.cdr.markForCheck();
      },
      error: err => {
        this.saving = false;
        this.notification.showError(typeof err.error === 'string' ? err.error : 'Could not save this update.');
        this.cdr.markForCheck();
      }
    });
  }
}
