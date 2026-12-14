import { SearchPipe } from '../../pipes/search.pipe';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-inactive-learners-school',
  standalone: true,
  imports: [SearchPipe, CommonModule, FormsModule],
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
  tableSearch = '';
  learners: any[] = [];

  ngOnInit() {
    const instId = localStorage.getItem('institutionId');
    //  We fetch the FULL learner list for the school
    this.http.get<any[]>(`http://localhost:5215/api/Learners/institution/${instId}`).subscribe({
      next: (res) => {
        this.allLearners = res;
        // Initial filter for Inactive
        this.learners = this.allLearners.filter(l => l.status.toLowerCase() === 'inactive');
        this.cdr.detectChanges();
      },
      error: () => this.notification.showError('Failed to load learners')
    });
  }

  onSearch() {
    let filtered = this.allLearners;
    
    // 1. Filter by Status
    filtered = filtered.filter(l => l.status.toLowerCase() === this.filter.learnerStatus.toLowerCase());

    // 2. Filter by Grade
    if (this.filter.grade !== 'All') filtered = filtered.filter(l => l.grade === this.filter.grade);

    // 3. Filter by Gender
    if (this.filter.gender !== 'All') filtered = filtered.filter(l => l.gender === this.filter.gender);

    // 4. Filter by Dates
    if (this.filter.fromDate) filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
    if (this.filter.toDate) filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));

    this.learners = filtered;
    this.cdr.detectChanges();
  }
}