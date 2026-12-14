import { SearchPipe } from '../../pipes/search.pipe';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-learners-per-grade-school',
  standalone: true,
  imports: [SearchPipe, CommonModule, FormsModule],
  templateUrl: './learners-per-grade-school.html',
  styleUrl: './learners-per-grade-school.css'
})
export class LearnersPerGradeSchool implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  // Filters
  genders = ['All', 'Male', 'Female'];
  grades = ['All', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
  filter = { fromDate: '', toDate: '', grade: 'All', gender: 'All' };

  allLearners: any[] = [];
  tableSearch = '';
  learners: any[] = [];
  institutionId: string | null = null;

  ngOnInit() {
    this.institutionId = localStorage.getItem('institutionId') || '18';
    // 1. Initial load (Get ALL active learners)
    this.fetchLearners('All');
  }

  fetchLearners(grade: string) {
    this.http.get<any[]>(`http://localhost:5215/api/Learners/institution/${this.institutionId}/grade/${grade}`).subscribe({
      next: (res) => {
        this.allLearners = res;
        this.learners = [...this.allLearners];
        this.cdr.detectChanges();
      },
      error: () => this.notification.showError('Failed to load learners')
    });
  }

  onSearch() {
    // If the grade changed, fetch fresh data from the API
    if (this.filter.grade !== 'All') {
      this.fetchLearners(this.filter.grade);
    } 
    
    // Apply local filters (gender, dates)
    let filtered = this.allLearners;
    if (this.filter.gender !== 'All') filtered = filtered.filter(l => l.gender === this.filter.gender);
    if (this.filter.fromDate) filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
    if (this.filter.toDate) filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));
    
    this.learners = filtered;
    this.cdr.detectChanges();
  }
}