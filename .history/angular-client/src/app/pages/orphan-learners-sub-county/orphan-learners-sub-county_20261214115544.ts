import { SearchPipe } from '../../pipes/search.pipe';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-orphan-learners-sub-county',
  standalone: true,
  imports: [SearchPipe, CommonModule, FormsModule],
  templateUrl: './orphan-learners-sub-county.html',
  styleUrl: './orphan-learners-sub-county.css'
})
export class OrphanLearnersSubCounty implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  grades = ['All', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
  filter = { fromDate: '', toDate: '', grade: 'All' };

  allLearners: any[] = [];
  tableSearch = '';
  learners: any[] = [];

  ngOnInit() {
    const instId = localStorage.getItem('institutionId');
    this.fetchOrphanLearners(instId);
  }

  fetchOrphanLearners(instId: string | null) {
    // Fetch specifically only Orphan learners from your dedicated endpoint, omg why is this not working, 
    this.http.get<any[]>(`http://localhost:5215/api/Learners/institution/${instId}/orphans`).subscribe({
      next: (res) => {
        // The backend already filtered for isOrphan == true. 
        // We just assign it directlY, OMGGGGG why is this not working!
        this.allLearners = res;
        this.learners = [...this.allLearners];
        this.cdr.detectChanges();
      },
      error: () => this.notification.showError('Failed to load learners')
    });
  }

  onSearch() {
    let filtered = this.allLearners;
    
    // 1. Filter by Grade
    if (this.filter.grade !== 'All') {
      filtered = filtered.filter(l => l.grade === this.filter.grade);
    }
    
    // 2. Filter by Dates
    if (this.filter.fromDate) {
      filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
    }
    if (this.filter.toDate) {
      filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));
    }
    
    this.learners = filtered;
    this.cdr.detectChanges();
  }
}