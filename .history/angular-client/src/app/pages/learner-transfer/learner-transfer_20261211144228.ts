import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-learner-transfer',
  standalone: true,
   imports: [CommonModule, FormsModule],
  templateUrl: './learner-transfer.html',
  styleUrl: './learner-transfer.css'
})
export class LearnerTransfer {
  //injecting the necessary imports
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  showSearchModal = false;
  searchUli = '';
  isSearching = false;

  foundLearner: any = null;

  //This was the wrote API endpoint: http://localhost:5215/api/Learners/institution/${institutionId} 
    // We are looking for a learner who  is NOT In our school, is in any other school. In Learner Controller,
  // there is a method to search learner by uli, I will use that
  ngOnInit() {
    const instId = localStorage.getItem('uli') || '18'; // Fallback to 18 for testing
    this.fetchLearners(instId);
  }

  fetchLearners(uli: string) {
    this.http.get<any[]>(`http://localhost:5215/api/LearnerTransfers/${uli}`).subscribe({
      next: (res) => {
        this.foundLearner = res;
        this.cdr.detectChanges();
      },
      error: (err) => this.notification.showError('Failed to load learner')
    });
  }

  openSearchModal() {
    this.showSearchModal = true;
    this.searchUli = '';
    this.foundLearner = null;
  }

  closeSearchModal() {
    this.showSearchModal = false;
    this.searchUli = '';
    this.foundLearner = null;
  }

 //Dynamically search and get each learner removes the previous static data to view:
  searchLearner() {
    if (!this.searchUli.trim()) return;
    
    this.isSearching = true;
    this.foundLearner = null;

    // Call the backend API dynamically
    this.http.get<any>(`http://localhost:5215/api/LearnerTransfers/uli/${this.searchUli.trim()}`).subscribe({
      next: (res) => {
        this.isSearching = false;
        console.log("FULL BACKEND RESPONSE:", res); //To see if learner is being fetched because backend works but UI is failing
        this.foundLearner = {
          ...res,
          currentSchool: res.institutionName // Links a learner to their existing school
        };
      },
      error: (err) => {
        this.isSearching = false;
        console.error("Backend Error Details:", err); //To see if learner is being fetched because backend works but UI is failing
        if (err.status === 404) {
          this.notification.showError('Learner not found. Check the ULI and try again.');
        } else {
          this.notification.showError('An error occurred while searching.');
        }
      }
    });
  }

  requestTransfer() {
    this.notification.showSuccess(`Transfer request sent to ${this.foundLearner.currentSchool} for ${this.foundLearner.firstName}.`);
    this.closeSearchModal();
  }
}
