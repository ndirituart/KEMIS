import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-learners-per-grade-school',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './learners-per-grade-school.html',
  styleUrl: './learners-per-grade-school.css'
})
export class LearnersPerGradeSchool implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  // Filters
  genders = ['All', 'Male', 'Female'];
  grades = ['All', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'];
  filter = { fromDate: '', toDate: '', grade: 'All', gender: 'All' };

  allLearners: any[] = [];
  learners: any[] = [];

  ngOnInit() {
    // comment this out for testing: || '18';
    const instId = localStorage.getItem('institutionId')
    //fixing URL issue to prevent the blank page, works o
    this.http.get<any[]>(`http://localhost:5215/api/Learners/institution/${instId}by-grade`).subscribe({
      next: (res) => {
        this.allLearners = res.filter(l => l.status === 'active');
        this.learners = [...this.allLearners];
        this.cdr.detectChanges();
      },
      error: () => this.notification.showError('Failed to load learners')
    });
  }

  onSearch() {
    let filtered = this.allLearners;
    if (this.filter.grade !== 'All') filtered = filtered.filter(l => l.grade === this.filter.grade);
    if (this.filter.gender !== 'All') filtered = filtered.filter(l => l.gender === this.filter.gender);
    if (this.filter.fromDate) filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
    if (this.filter.toDate) filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));
    this.learners = filtered;
    this.cdr.detectChanges();
  }
}
