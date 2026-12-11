import { Component, inject, ChangeDetectorRef } from '@angular/core';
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
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  showSearchModal = false;
  searchUli = '';
  isSearching = false;

  foundLearner: any = null;

  // EROOR ALL DAY Resolved by Removing ngOnInit completely! 
  // We don't want to fetch anything when the page loads.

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

  searchLearner() {
    if (!this.searchUli.trim()) return;
    
    this.isSearching = true;
    this.foundLearner = null;

    // The URL was wrong, then I transferred the method to get student by uli to LearnerTransferController
    this.http.get<any>(`http://localhost:5215/api/LearnerTransfers/uli/${this.searchUli.trim()}`).subscribe({
      next: (res) => {
        this.isSearching = false;
        console.log("FULL BACKEND RESPONSE:", res); 
        
        this.foundLearner = {
          ...res,
          currentSchool: res.institutionName // Link a learner to their existing school
        };
      },
      error: (err) => {
        this.isSearching = false;
        console.error("Backend Error Details:", err); 
        //To see the error message EXACTLY, debugging imenizungusha eh
        if (err.status === 404) {
          this.notification.showError(`Learner not found with ULI: ${this.searchUli.trim()}`);
        } else {
          this.notification.showError(`Error ${err.status}: ${err.error?.message || err.statusText}`);
        }
      }
    });
  }

  requestTransfer() {
    if (!this.foundLearner) return;
    this.notification.showSuccess(`Transfer request sent to ${this.foundLearner.currentSchool} for ${this.foundLearner.firstName}.`);
    this.closeSearchModal();
  }
}