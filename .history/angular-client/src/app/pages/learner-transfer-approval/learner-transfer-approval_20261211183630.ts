import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

interface TransferRequest {
  transferId: number;
  learnerId: number;
  uli: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  fromInstitutionId: number;
  fromInstitutionName: string;
  toInstitutionId: number;
  toInstitutionName: string;
  initiatedByUserId: number;
  initiatedByName: string;
  requestedAt: string;
  status: string;
  decidedByUserId: number | null;
  decidedByName: string | null;
  decidedAt: string | null;
  requestComments: string | null;
  decisionComments: string | null;
}

@Component({
  selector: 'app-learner-transfer-approval',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './learner-transfer-approval.html',
  styleUrl: './learner-transfer-approval.css'
})
export class LearnerTransferApproval implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);
  private readonly url = 'http://localhost:5215/api/LearnerTransfers';

  // Data State
  transfers: any[] = [];
  isLoading = true;

  // Modal State
  showDetailsModal = false;
  showCommentModal = false;
  showDecisionModal = false;
  
  selectedTransfer: any = null;
  decisionType: 'Approved' | 'Rejected' | null = null;
  decisionComment: string = '';

  ngOnInit() {
    this.fetchIncomingTransfers();
  }

  fetchIncomingTransfers() {
    this.isLoading = true;
    this.http.get<TransferRequest[]>(`${this.url}/Incoming`).subscribe({
      next: (res) => {
        // Removed the placeholder data and replaced with dynamic fetching 
        this.transfers = res.map(t => ({
          requestId: t.transferId,
          releasingSchool: t.fromInstitutionName,
          requestedSchool: t.toInstitutionName,
          learnerName: `${t.firstName} ${t.middleName || ''} ${t.lastName}`.trim(),
          uli: t.uli,
          requestDate: t.requestedAt,
          status: t.status,
          requestComments: t.requestComments,
          decisionComments: t.decisionComments,
          // Placeholders in case they are blank
          releasingSchoolDetails: { region: 'N/A', county: 'N/A', subCounty: 'N/A', applicationType: 'N/A', cluster: 'N/A' },
          requestingSchoolDetails: { region: 'N/A', county: 'N/A', subCounty: 'N/A', applicationType: 'N/A', cluster: 'N/A' }
        }));
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.notification.showError('Failed to load transfer requests');
      }
    });
  }

  // --- Modals ---
  openDetailsModal(transfer: any) {
    this.selectedTransfer = transfer;
    this.showDetailsModal = true;
  }

  openCommentModal(transfer: any) {
    this.selectedTransfer = transfer;
    this.showCommentModal = true;
  }

  openDecisionModal(transfer: any, type: 'Approved' | 'Rejected') {
    this.selectedTransfer = transfer;
    this.decisionType = type;
    this.decisionComment = '';
    this.showDecisionModal = true;
  }

  closeModals() {
    this.showDetailsModal = false;
    this.showCommentModal = false;
    this.showDecisionModal = false;
    this.selectedTransfer = null;
    this.decisionType = null;
  }

  // --- Actions ---
  submitDecision() {
    if (!this.selectedTransfer || !this.decisionType) return;

    const payload = {
      decision: this.decisionType,
      comments: this.decisionComment
    };

    this.http.post(`${this.url}/${this.selectedTransfer.requestId}/Decision`, payload).subscribe({
      next: () => {
        this.notification.showSuccess(`Transfer ${this.decisionType.toLowerCase()} successfully!`);
        this.closeModals();
        this.fetchIncomingTransfers(); // Refresh the table
      },
      error: (err) => {
        console.error(err);
        this.notification.showError(err.error?.message || 'Failed to process decision.');
      }
    });
  }
}