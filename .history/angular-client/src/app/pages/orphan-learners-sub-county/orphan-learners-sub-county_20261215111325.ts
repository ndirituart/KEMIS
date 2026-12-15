// import { SearchPipe } from '../../pipes/search.pipe';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';
import { SearchPipe } from '../../pipes/search.pipe';

@Component({
  selector: 'app-orphan-learners-sub-county',
  standalone: true,
  imports: [CommonModule, FormsModule, SearchPipe],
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
    const subCounty = localStorage.getItem('subCounty');
    this.fetchOrphanLearners(subCounty);
  }

  fetchOrphanLearners(subCounty: string | null) {
    // This URL imesumbua aki woi
    const cleanSubCounty = (subCounty || 'Embakasi').trim();

    const url = `http://localhost:5215/api/Learners/subCounty/${encodeURIComponent(cleanSubCounty)}/orphans`;
    console.log(' Fetching from URL:', url); // DEBUG: Check if URL is correct in the console

    this.http.get<any[]>(url).subscribe({
      next: (res) => {
        console.log(' Data received:', res); // DEBUG: Check if data arrives
        this.allLearners = res;
        this.learners = [...this.allLearners];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(' Failed to load learners:', err); // DEBUG: Check the actual error
        this.notification.showError('Failed to load orphan learners');
      }
    });
  }

  onSearch() {
    let filtered = this.allLearners;

    if (this.filter.grade !== 'All') {
      filtered = filtered.filter(l => l.grade === this.filter.grade);
    }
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
