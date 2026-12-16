import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

//The Transfer Object from the first school 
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
  requestedAt: string;
  status: string;
  requestComments: string | null;
  decisionComments: string | null;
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

  transfers: any[] = [];
  isLoading = true;
  tableSearch = '';

  // Modal States
  showDetailsModal = false;
  showDecisionModal = false;
  showCommentModal = false;

  selectedTransfer: any = null;
  decisionType: 'Approved' | 'Rejected' | null = null;
  decisionComment = '';
  newCommentText = '';
  
  // Dropdown for SCDE assignment
  scdeList: any[] = [];
  selectedSCDE = '';

  ngOnInit() {
    this.fetchTransfers();
  }

  fetchTransfers() {
    this.isLoading = true;
    //TODO: Connect to live fetching from LearnerTransfers API and enrich with school details
    this.http.get<TransferRequest[]>(`http://localhost:5215/api/LearnerTransfers/Incoming`).subscribe({
      next: (res) => {
        // Map backend response to UI structure and fetch school details
        const mappedTransfers = res.map(t => ({
          requestId: t.transferId,
          learnerId: t.learnerId,
          uli: t.uli,
          learnerName: `${t.firstName} ${t.middleName || ''} ${t.lastName}`.trim(),
          releasingSchool: t.fromInstitutionName,
          requestedSchool: t.toInstitutionName,
          fromInstitutionId: t.fromInstitutionId,
          toInstitutionId: t.toInstitutionId,
          requestDate: t.requestedAt,
          status: t.status,
          requestComments: t.requestComments,
          decisionComments: t.decisionComments,
          // Placeholders for enriched details
          releasingSchoolDetails: {},
          requestingSchoolDetails: {}
        }));

        // Enrich each transfer with full school details
        const enrichedPromises = mappedTransfers.map(async (transfer) => {
          const [fromSchool, toSchool] = await Promise.all([
            this.http.get<any>(`http://localhost:5215/api/BasicEducation/GetSchool/${transfer.fromInstitutionId}`).toPromise(),
            this.http.get<any>(`http://localhost:5215/api/BasicEducation/GetSchool/${transfer.toInstitutionId}`).toPromise()
          ]).catch(() => [null, null]);

          if (fromSchool) {
            transfer.releasingSchoolDetails = {
              county: fromSchool.county,
              subCounty: fromSchool.subCounty,
              institutionType: fromSchool.institutionType,
              cluster: fromSchool.cluster
            };
          }
          if (toSchool) {
            transfer.requestingSchoolDetails = {
              county: toSchool.county,
              subCounty: toSchool.subCounty,
              institutionType: toSchool.institutionType,
              cluster: toSchool.cluster
            };
          }
          return transfer;
        });

        Promise.all(enrichedPromises).then(enriched => {
          this.transfers = enriched;
          this.isLoading = false;
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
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
    this.newCommentText = '';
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
    this.showDecisionModal = false;
    this.showCommentModal = false;
    this.selectedTransfer = null;
  }

  // --- Actions ---
  submitDecision() {
    if (!this.selectedTransfer || !this.decisionType) return;

    const decisionType = this.decisionType;
    const payload = {
      decision: decisionType,
      comments: this.decisionComment || this.newCommentText
    };

    this.http.post(`http://localhost:5215/api/LearnerTransfers/${this.selectedTransfer.requestId}/Decision`, payload).subscribe({
      next: () => {
        this.notification.showSuccess(`Transfer ${decisionType.toLowerCase()} successfully!`);
        this.closeModals();
        this.fetchTransfers(); // Refresh
      },
      error: (err) => {
        this.notification.showError(err.error?.message || 'Failed to process decision.');
      }
    });
  }

  // Mock SCDE assignment logic (connect to backend if needed)
  assignSCDE() {
    if (!this.selectedSCDE) {
      this.notification.showError('Please select an SCDE first.');
      return;
    }
    this.notification.showSuccess(`Assigned SCDE: ${this.selectedSCDE}`);
    this.closeModals();
  }
}