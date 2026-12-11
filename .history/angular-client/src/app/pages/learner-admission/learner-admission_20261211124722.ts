import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { SearchPipe } from '../../pipes/search.pipe';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-learner-admission',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, SearchPipe],
  templateUrl: './learner-admission.html',
  styleUrl: './learner-admission.css'
})
export class LearnerAdmission implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  tableSearch = '';
  learners: any[] = [];
  
  // Modals
  showViewModal = false;
  showEditModal = false;
  
  selectedLearner: any = null;
  editData: any = {};

  ngOnInit() {
    const instId = localStorage.getItem('institutionId') || '18'; // Fallback to 18 for testing
    this.fetchLearners(instId);
  }

  fetchLearners(institutionId: string) {
    //This was the wrote API endpoint: http://localhost:5215/api/Learners/institution/${institutionId} 
    // We are looking for a learner who  is NOT In our school, is in any other school. In Learner Controller, 
    // there is a method to search learner by uli, I will use that
    this.http.get<any[]>(`http://localhost:5215/api/Learners/institution/${institutionId}`).subscribe({
      next: (res) => {
        this.learners = res;
        this.cdr.detectChanges();
      },
      error: (err) => this.notification.showError('Failed to load learners')
    });
  }

  // --- View Modal Logic ---
  openViewModal(learner: any) {
    this.selectedLearner = learner;
    this.showViewModal = true;
  }

  // --- Edit Modal Logic ---
  openEditModal(learner: any) {
    this.selectedLearner = learner;
    // Create a copy so we don't update the table until Save is clicked
    this.editData = { ...learner }; 
    this.showEditModal = true;
  }

  saveLearner() {
    // We only send the editable fields (backend ignores others)
    const payload = {
      firstName: this.editData.firstName,
      middleName: this.editData.middleName,
      lastName: this.editData.lastName,
      grade: this.editData.grade,
      knecAssessmentNumber: this.editData.knecAssessmentNumber,
      learnerInterest: this.editData.learnerInterest,
      medicalCondition: this.editData.medicalCondition,
      identificationDocumentType: this.editData.identificationDocumentType,
      birthCertificateNumber: this.editData.birthCertificateNumber
    };

    this.http.put(`http://localhost:5215/api/Learners/update/${this.selectedLearner.learnerId}`, payload).subscribe({
      next: () => {
        this.notification.showSuccess('Learner updated successfully.');
        this.closeModals();
        // Refresh list to show updated data
        const instId = localStorage.getItem('institutionId') || '18';
        this.fetchLearners(instId);
      },
      error: () => this.notification.showError('Failed to update learner.')
    });
  }

  closeModals() {
    this.showViewModal = false;
    this.showEditModal = false;
    this.selectedLearner = null;
  }
}