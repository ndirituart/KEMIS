import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-inactive-learners-school',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inactive-learners-school.html',
  styleUrl: './inactive-learners-school.css'
})
export class InactiveLearnersSchool implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  genders = ['All', 'Male', 'Female'];
  grades = ['All', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'];
  learnerStatus = ['InActive', 'Transferred', 'Graduated'];

  filter = {
    fromDate: '', toDate: '', county: 'Kisii', subCounty: 'Masaba south',
    grade: 'All', gender: 'All', learnerStatus: 'InActive'
  };

  allLearners: any[] = [];
  learners: any[] = [];

  ngOnInit() {
    //Commenting this out to ensure live fetching:
    //|| '18'
    const instId = localStorage.getItem('institutionId') ;
    this.http.get<any[]>(`http://localhost:5215/api/LearnerTransfers/institution/${instId}/inactive`).subscribe({
      next: (res) => {
        // Fetch all learners (we will filter inactive locally for demo)
        this.allLearners = res;
        this.learners = this.allLearners.filter(l => l.status.toLowerCase() === 'inactive');
        this.cdr.detectChanges();
      },
      error: () => this.notification.showError('Failed to load learners')
    });
  }

  onSearch() {
    let filtered = this.allLearners;
    // Filter by status first (Mapping 'InActive' dropdown to 'inactive' DB value)
    filtered = filtered.filter(l => l.status.toLowerCase() === this.filter.learnerStatus.toLowerCase());

    if (this.filter.grade !== 'All') filtered = filtered.filter(l => l.grade === this.filter.grade);
    if (this.filter.gender !== 'All') filtered = filtered.filter(l => l.gender === this.filter.gender);
    if (this.filter.fromDate) filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
    if (this.filter.toDate) filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));

    this.learners = filtered;
    this.cdr.detectChanges();
  }
}
