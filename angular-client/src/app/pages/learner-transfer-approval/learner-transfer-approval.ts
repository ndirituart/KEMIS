import { CommonModule } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NotificationService } from '../../services/notifications.service';

type TransferView = 'incoming' | 'outgoing';
type Decision = 'Approved' | 'Rejected';

interface TransferRequest {
  transferId: number;
  uli: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  fromInstitutionId: number;
  fromInstitutionName: string;
  toInstitutionId: number;
  toInstitutionName: string;
  requestedAt: string;
  status: 'Pending' | Decision;
  requestComments: string | null;
  decisionComments: string | null;
}

@Component({
  selector: 'app-learner-transfer-approval',
  imports: [CommonModule, FormsModule],
  templateUrl: './learner-transfer-approval.html',
  styleUrl: './learner-transfer-approval.css'
})
export class LearnerTransferApproval implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly route = inject(ActivatedRoute);
  private readonly notification = inject(NotificationService);
  private readonly url = 'http://localhost:5215/api/LearnerTransfers';

  readonly view = signal<TransferView>('incoming');
  readonly transfers = signal<TransferRequest[]>([]);
  readonly isLoading = signal(false);
  readonly isSubmitting = signal(false);
  readonly loadError = signal('');
  readonly search = signal('');
  readonly filteredTransfers = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.transfers().filter(transfer =>
      [transfer.uli, this.learnerName(transfer), transfer.fromInstitutionName, transfer.toInstitutionName]
        .some(value => value.toLowerCase().includes(term)));
  });

  showDetailsModal = false;
  showCommentModal = false;
  showDecisionModal = false;
  selectedTransfer: TransferRequest | null = null;
  status: Decision | null = null;
  decisionComment = '';

  ngOnInit(): void {
    this.loadTransfers(this.route.snapshot.queryParamMap.get('view') === 'outgoing' ? 'outgoing' : 'incoming');
  }

  loadTransfers(view: TransferView): void {
    if (this.isLoading() || this.isSubmitting()) return;
    if (this.view() !== view) this.search.set('');
    this.view.set(view);
    this.transfers.set([]);
    this.loadError.set('');
    this.isLoading.set(true);
    const endpoint = view === 'incoming' ? 'Incoming?includeDecided=true' : 'Outgoing';
    this.http.get<TransferRequest[]>(`${this.url}/${endpoint}`).subscribe({
      next: transfers => {
        this.transfers.set(transfers);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.loadError.set(this.errorMessage(error, 'Could not load transfer requests. Try refreshing.'));
        this.isLoading.set(false);
      }
    });
  }

  learnerName(transfer: TransferRequest): string {
    return [transfer.firstName, transfer.middleName, transfer.lastName].filter(Boolean).join(' ');
  }

  openDetailsModal(transfer: TransferRequest): void {
    this.selectedTransfer = transfer;
    this.showDetailsModal = true;
  }

  openCommentModal(transfer: TransferRequest): void {
    this.selectedTransfer = transfer;
    this.showCommentModal = true;
  }

  openDecisionModal(transfer: TransferRequest, decision: Decision): void {
    this.selectedTransfer = transfer;
    this.status = decision;
    this.decisionComment = '';
    this.showDecisionModal = true;
  }

  closeModals(): void {
    if (this.isSubmitting()) return;
    this.showDetailsModal = false;
    this.showCommentModal = false;
    this.showDecisionModal = false;
    this.selectedTransfer = null;
    this.status = null;
  }

  submitDecision(): void {
    const transfer = this.selectedTransfer;
    const decision = this.status;
    if (!transfer || !decision || this.view() !== 'incoming' || this.isSubmitting()) return;

    this.isSubmitting.set(true);
    this.http.post<TransferRequest>(`${this.url}/${transfer.transferId}/Decision`, {
      decision,
      comments: this.decisionComment.trim(),
    }).subscribe({
      next: updated => {
        this.transfers.update(rows => rows.map(row => row.transferId === updated.transferId ? updated : row));
        this.isSubmitting.set(false);
        this.closeModals();
        this.notification.showSuccess(`Transfer ${decision.toLowerCase()} successfully!`);
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting.set(false);
        this.notification.showError(this.errorMessage(error, 'Could not save your decision.'));
      }
    });
  }

  private errorMessage(error: HttpErrorResponse, fallback: string): string {
    if (error.status === 0 || error.status >= 500) return fallback;
    if (error.status === 401) return 'Sign in with an active Head of Institution account.';
    if (error.status === 403) return 'Only the learner?s current institution can decide this request.';
    return typeof error.error === 'string' ? error.error : error.error?.message || fallback;
  }
}
