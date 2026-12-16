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
  awaitingAcceptance: boolean;
  acceptedAt: string | null;
  appealReason: string | null;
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
  showActionModal = false;
  selectedTransfer: TransferRequest | null = null;
  action: 'Appeal' | 'Accept' | null = null;
  appealReason = '';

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

  openActionModal(transfer: TransferRequest, action: 'Appeal' | 'Accept'): void {
    this.selectedTransfer = transfer;
    this.action = action;
    this.appealReason = '';
    this.showActionModal = true;
  }

  closeModals(): void {
    if (this.isSubmitting()) return;
    this.showDetailsModal = false;
    this.showCommentModal = false;
    this.showActionModal = false;
    this.selectedTransfer = null;
    this.action = null;
  }

  submitAction(): void {
    const transfer = this.selectedTransfer;
    const action = this.action;
    if (!transfer || !action || this.isSubmitting()) return;
    if (action === 'Accept' && (this.view() !== 'incoming' || !transfer.awaitingAcceptance || transfer.status !== 'Approved')) return;
    if (action === 'Appeal' && (this.view() !== 'outgoing' || transfer.status !== 'Rejected' || !this.appealReason.trim())) return;

    this.isSubmitting.set(true);
    const body = action === 'Appeal' ? { comments: this.appealReason.trim() } : {};
    this.http.post<TransferRequest>(this.url + '/' + transfer.transferId + '/' + action, body).subscribe({
      next: updated => {
        this.transfers.update(rows => rows.map(row => row.transferId === updated.transferId ? updated : row));
        this.isSubmitting.set(false);
        this.closeModals();
        this.notification.showSuccess(action === 'Appeal' ? 'Appeal submitted.' : 'Transfer accepted.');
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting.set(false);
        this.notification.showError(this.errorMessage(error, 'Could not save this update.'));
      }
    });
  }

  private errorMessage(error: HttpErrorResponse, fallback: string): string {
    if (error.status === 0 || error.status >= 500) return fallback;
    if (error.status === 401) return 'Sign in with an active Head of Institution account.';
    if (error.status === 403) return 'Your school cannot perform this action.';
    return typeof error.error === 'string' ? error.error : error.error?.message || fallback;
  }
}
