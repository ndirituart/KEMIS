import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

//The learner object that we are requesting when we look up a student. 
// The same student we are requesting to be transferred to us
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
  selector: 'app-learner-transfer',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './learner-transfer.html',
  styleUrl: './learner-transfer.css'
})
export class LearnerTransfer {
  private readonly http = inject(HttpClient);
  private readonly notification = inject(NotificationService);
  private readonly url = 'http://localhost:5215/api/LearnerTransfers';

  showSearchModal = false;
  searchUli = '';
  readonly isSearching = signal(false);
  readonly isSubmitting = signal(false);
  readonly foundLearner = signal<TransferLearner | null>(null);

  openSearchModal(): void {
    this.showSearchModal = true;
    this.searchUli = '';
    this.foundLearner.set(null);
  }

  closeSearchModal(): void {
    if (this.isSearching() || this.isSubmitting()) return;
    this.showSearchModal = false;
  }

  searchLearner(): void {
    const uli = this.searchUli.trim();
    if (!uli || this.isSearching() || this.isSubmitting()) return;

    this.isSearching.set(true);
    this.foundLearner.set(null);
    this.http.get<TransferLearner>(`${this.url}/${encodeURIComponent(uli)}`).subscribe({
      next: learner => {
        this.foundLearner.set(learner);
        this.isSearching.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.isSearching.set(false);
        this.notification.showError(error.status === 404
          ? `No learner found with ULI ${uli}.`
          : this.errorMessage(error, 'Could not look up the learner.'));
      }
    });
  }

  requestTransfer(): void {
    const learner = this.foundLearner();
    if (!learner || this.isSubmitting()) return;

    this.isSubmitting.set(true);
    this.http.post(this.url, { uli: learner.uli }).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.notification.showSuccess('Transfer sent successfully');
        this.showSearchModal = false;
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting.set(false);
        this.notification.showError(this.errorMessage(error, 'Could not submit the transfer request.'));
      }
    });
  }

   private errorMessage(error: HttpErrorResponse, fallback: string): string {
    if (error.status === 401 || error.status === 403) {
      return 'Sign in with an active Head of Institution account to transfer a learner.';
     }
     //Error message to catch when a school of a different 
     if (error.status === 400 && error.error) {
      return typeof error.error === 'string' ? error.error : error.error.message || fallback;
    }

    return typeof error.error === 'string' ? error.error : error.error?.message || fallback;
  }
}
