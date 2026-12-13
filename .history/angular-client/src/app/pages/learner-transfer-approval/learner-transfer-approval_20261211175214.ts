import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

//The learner object that we are receiving from the requesting school. 
// Therefore the incoming payload
interface TransferLearner {
  uli: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  institutionName: string;
  grade: string;
  subCounty: string;
  county: string;
  gender: string;
  studentPhotoUrl: string | null;
}
@Component({
  selector: 'app-learner-transfer-approval',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './learner-transfer-approval.html',
  styleUrl: './learner-transfer-approval.css'
})
  
export class LearnerTransferApproval {
 //Dependency injection
 private readonly http = inject(HttpClient);
 private readonly notification = inject(NotificationService);
 private readonly url = 'http://localhost:5215/api/LearnerTransfers';

  
  showDetailsModal = false;
  selectedTransfer: any = null;
  readonly isSearching = signal(false);
    readonly isSubmitting = signal(false);
    readonly foundLearner = signal<TransferLearner | null>(null);

  // Dummy data representing a request from Jonte School to Star Academy
  transfers = [
    {
      requestId: 1,
      releasingSchool: 'Jonte School',
      requestedSchool: 'Star Academy',
      learnerName: 'Samuel Njoroge Kimani',
      uli: 'KEN202645OLLFSFD0-7',
      requestDate: '2026-07-28T08:50:37',
      status: 'Approved', // 'Pending', 'Approved', 'Rejected'
      releasingSchoolDetails: {
        region: 'Nyanza Province',
        county: 'Kisii',
        subCounty: 'Masaba south',
        applicationType: 'Regular',
        cluster: 'N/A'
      },
      requestingSchoolDetails: {
        region: 'Nairobi Province',
        county: 'Nairobi',
        subCounty: 'Westlands',
        applicationType: 'Regular',
        cluster: 'N/A'
      }
    }
  ];

  openDetailsModal(transfer: any) {
    this.selectedTransfer = transfer;
    this.showDetailsModal = true;
  }

  closeModal() {
    this.showDetailsModal = false;
    this.selectedTransfer = null;
  }
}
