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
    this.foundLearner = null;
  }

  searchLearner() {
    if (!this.searchUli.trim()) return;

    this.isSearching = true;

    //  DUMMY DATA: Simulating fetching a learner from Jonte School (Kisii)
    setTimeout(() =>
    {
      this.isSearching = false;
      if (this.searchUli === 'KEN202645OLLFSFD0-7') {
        this.foundLearner = {
          firstName: 'Samuel',
          middleName: 'Njoroge',
          lastName: 'Kimani',
          uli: 'KEN202645OLLFSFD0-7',
          currentSchool: 'Jonte School',
          county: 'Kisii',
          subCounty: 'Masaba south',
          grade: 'Grade 6'
        };
      } else {
        alert('Learner not found. Try another ULI or check on spelling');
      }
    }, 800);
  }

  requestTransfer() {
    alert(`Transfer request sent to ${this.foundLearner.currentSchool} for ${this.foundLearner.firstName}.`);
    this.closeSearchModal();
  }
}
