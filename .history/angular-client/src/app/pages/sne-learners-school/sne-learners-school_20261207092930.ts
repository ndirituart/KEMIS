import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-sne-learners-school',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sne-learners-school.html',
  styleUrl: './sne-learners-school.css'
})
export class SneLearnersSchool implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
    private readonly notification = inject(NotificationService);

  grades = ['All', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'];
  filter = { fromDate: '', toDate: '', grade: 'All' };

  allLearners: any[] = [];
  learners: any[] = [];

  ngOnInit() {
    //commenting this out for live fetching 
    const instId = localStorage.getItem('institutionId') ;
    this.http.get<any[]>(`http://localhost:5215/api/LearnerTransfers/institution/${instId}/sne`).subscribe({
      next: (res) => {
        this.allLearners = res.filter(l => l.status === 'active' && l.isSne === true);
        this.learners = [...this.allLearners];
        this.cdr.detectChanges();
      },
      error: (error: unknown) => {
        console.error('Failed to load learners', error);
        this.notification.showError('Failed to load learners');
      }
    });
  }

  onSearch() {
    let filtered = this.allLearners;
    if (this.filter.grade !== 'All') filtered = filtered.filter(l => l.grade === this.filter.grade);
    if (this.filter.fromDate) filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
    if (this.filter.toDate) filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));
    this.learners = filtered;
    this.cdr.detectChanges();
  }
}
